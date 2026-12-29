import AVFoundation
import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

let fm = FileManager.default
let cwd = fm.currentDirectoryPath
let assetsDir = "\(cwd)/public/assets"
let outDir = "\(assetsDir)/previews"
try fm.createDirectory(atPath: outDir, withIntermediateDirectories: true)

let W = 960
let H = 540
let FPS: Int32 = 24

func saveJPEG(_ image: CGImage, to path: String, quality: CGFloat = 0.84) {
    let url = URL(fileURLWithPath: path)
    guard let dest = CGImageDestinationCreateWithURL(url as CFURL, UTType.jpeg.identifier as CFString, 1, nil) else {
        fatalError("Failed to create JPEG destination at \(path)")
    }
    let opts: [CFString: Any] = [kCGImageDestinationLossyCompressionQuality: quality]
    CGImageDestinationAddImage(dest, image, opts as CFDictionary)
    CGImageDestinationFinalize(dest)
}

func renderAspectFill(_ src: CGImage, width: Int = W, height: Int = H, zoom: CGFloat = 1.0, forceFill: Bool = false, bgHex: (CGFloat, CGFloat, CGFloat) = (0.055, 0.055, 0.05)) -> CGImage {
    let cs = CGColorSpaceCreateDeviceRGB()
    let ctx = CGContext(
        data: nil,
        width: width,
        height: height,
        bitsPerComponent: 8,
        bytesPerRow: width * 4,
        space: cs,
        bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue
    )!
    ctx.setFillColor(red: bgHex.0, green: bgHex.1, blue: bgHex.2, alpha: 1.0)
    ctx.fill(CGRect(x: 0, y: 0, width: width, height: height))

    let sw = CGFloat(src.width)
    let sh = CGFloat(src.height)
    let tw = CGFloat(width)
    let th = CGFloat(height)

    let isPortrait = !forceFill && (sh > sw * 1.25)
    ctx.interpolationQuality = .high

    if isPortrait {
        // Draw soft zoomed ambient backdrop so portrait mobile films never show harsh black bars
        let bgScale = max(tw / sw, th / sh) * 1.15
        let bgW = sw * bgScale
        let bgH = sh * bgScale
        ctx.saveGState()
        ctx.setAlpha(0.32)
        ctx.draw(src, in: CGRect(x: (tw - bgW) / 2.0, y: (th - bgH) / 2.0, width: bgW, height: bgH))
        ctx.restoreGState()
    }

    let baseScale = isPortrait ? min(tw / sw, th / sh) : max(tw / sw, th / sh)
    let scale = baseScale * zoom
    let dw = sw * scale
    let dh = sh * scale
    let dx = (tw - dw) / 2.0
    let dy = (th - dh) / 2.0

    ctx.draw(src, in: CGRect(x: dx, y: dy, width: dw, height: dh))
    return ctx.makeImage()!
}

func createPixelBuffer(from image: CGImage, pool: CVPixelBufferPool) -> CVPixelBuffer? {
    var pb: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, pool, &pb)
    guard let buffer = pb else { return nil }
    CVPixelBufferLockBaseAddress(buffer, [])
    defer { CVPixelBufferUnlockBaseAddress(buffer, []) }
    let base = CVPixelBufferGetBaseAddress(buffer)
    let bytesPerRow = CVPixelBufferGetBytesPerRow(buffer)
    let cs = CGColorSpaceCreateDeviceRGB()
    if let ctx = CGContext(
        data: base,
        width: W,
        height: H,
        bitsPerComponent: 8,
        bytesPerRow: bytesPerRow,
        space: cs,
        bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue
    ) {
        ctx.draw(image, in: CGRect(x: 0, y: 0, width: W, height: H))
    }
    return buffer
}

func writeMP4(frames: [CGImage], to outPath: String) {
    if fm.fileExists(atPath: outPath) { try? fm.removeItem(atPath: outPath) }
    let url = URL(fileURLWithPath: outPath)
    let writer = try! AVAssetWriter(outputURL: url, fileType: .mp4)
    let settings: [String: Any] = [
        AVVideoCodecKey: AVVideoCodecType.h264,
        AVVideoWidthKey: W,
        AVVideoHeightKey: H,
        AVVideoCompressionPropertiesKey: [
            AVVideoAverageBitRateKey: 1_100_000,
            AVVideoProfileLevelKey: AVVideoProfileLevelH264MainAutoLevel,
        ],
    ]
    let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
    input.expectsMediaDataInRealTime = false
    let attrs: [String: Any] = [
        kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
        kCVPixelBufferWidthKey as String: W,
        kCVPixelBufferHeightKey as String: H,
    ]
    let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: attrs)
    writer.add(input)
    writer.shouldOptimizeForNetworkUse = true
    writer.startWriting()
    writer.startSession(atSourceTime: .zero)

    guard let pool = adaptor.pixelBufferPool else { fatalError("No pixelBufferPool") }
    for (i, frame) in frames.enumerated() {
        while !input.isReadyForMoreMediaData { Thread.sleep(forTimeInterval: 0.005) }
        if let pb = createPixelBuffer(from: frame, pool: pool) {
            let pts = CMTime(value: CMTimeValue(i), timescale: FPS)
            adaptor.append(pb, withPresentationTime: pts)
        }
    }
    input.markAsFinished()
    let sem = DispatchSemaphore(value: 0)
    writer.finishWriting { sem.signal() }
    sem.wait()
}

func extractVideoFrames(from path: String, startRatio: Double, durationSec: Double) -> [CGImage] {
    let url = URL(fileURLWithPath: path)
    let asset = AVURLAsset(url: url)
    let dur = CMTimeGetSeconds(asset.duration)
    guard dur.isFinite && dur > 0.2 else { return [] }

    let actualDur = min(durationSec, max(0.5, dur - 0.1))
    let maxStart = max(0.0, dur - actualDur)
    let startSec = min(maxStart, dur * startRatio)

    let gen = AVAssetImageGenerator(asset: asset)
    gen.appliesPreferredTrackTransform = true
    gen.requestedTimeToleranceBefore = CMTime(value: 1, timescale: 60)
    gen.requestedTimeToleranceAfter = CMTime(value: 1, timescale: 60)
    gen.maximumSize = CGSize(width: W, height: H)

    let count = max(1, Int(actualDur * Double(FPS)))
    var out: [CGImage] = []
    out.reserveCapacity(count)
    for i in 0..<count {
        let t = startSec + (Double(i) / Double(FPS))
        let cm = CMTime(seconds: t, preferredTimescale: 600)
        if let img = try? gen.copyCGImage(at: cm, actualTime: nil) {
            out.append(renderAspectFill(img))
        }
    }
    return out
}

func extractGIFFrames(from path: String, maxFrames: Int) -> [CGImage] {
    let url = URL(fileURLWithPath: path)
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil) else { return [] }
    let count = CGImageSourceGetCount(src)
    guard count > 0 else { return [] }
    let step = max(1, count / maxFrames)
    var out: [CGImage] = []
    var idx = 0
    while idx < count && out.count < maxFrames {
        if let img = CGImageSourceCreateImageAtIndex(src, idx, nil) {
            out.append(renderAspectFill(img))
        }
        idx += step
    }
    return out
}

func loadImage(_ path: String) -> CGImage? {
    let url = URL(fileURLWithPath: path)
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
    return CGImageSourceCreateImageAtIndex(src, 0, nil)
}

let onlyIds = Set(CommandLine.arguments.dropFirst())
func shouldBuild(_ id: String) -> Bool { onlyIds.isEmpty || onlyIds.contains(id) }

func buildVideoHighlight(id: String, clips: [(String, Double, Double)], posterOverride: String? = nil) {
    guard shouldBuild(id) else { return }
    print("Building \(id)...")
    var frames: [CGImage] = []
    for (rel, startRatio, dur) in clips {
        frames.append(contentsOf: extractVideoFrames(from: "\(assetsDir)/\(rel)", startRatio: startRatio, durationSec: dur))
    }
    guard !frames.isEmpty else {
        print("  WARNING: no frames for \(id)")
        return
    }
    writeMP4(frames: frames, to: "\(outDir)/\(id).mp4")
    if let pRel = posterOverride, let pImg = loadImage("\(assetsDir)/\(pRel)") {
        saveJPEG(renderAspectFill(pImg), to: "\(outDir)/\(id).jpg")
    } else {
        saveJPEG(frames[frames.count / 3], to: "\(outDir)/\(id).jpg")
    }
    print("  -> \(id).mp4 (\(frames.count) frames) + \(id).jpg")
}

func buildGIFHighlight(id: String, gifs: [(String, Int)], posterOverride: String? = nil) {
    guard shouldBuild(id) else { return }
    print("Building \(id) (GIF montage)...")
    var frames: [CGImage] = []
    for (rel, maxF) in gifs {
        let extracted = extractGIFFrames(from: "\(assetsDir)/\(rel)", maxFrames: maxF)
        // Duplicate each frame 2x so 12fps GIFs play smoothly at 24fps
        for f in extracted {
            frames.append(f)
            frames.append(f)
        }
    }
    guard !frames.isEmpty else { return }
    writeMP4(frames: frames, to: "\(outDir)/\(id).mp4")
    if let pRel = posterOverride, let pImg = loadImage("\(assetsDir)/\(pRel)") {
        saveJPEG(renderAspectFill(pImg, forceFill: true), to: "\(outDir)/\(id).jpg")
    } else {
        saveJPEG(frames[frames.count / 2], to: "\(outDir)/\(id).jpg")
    }
    print("  -> \(id).mp4 (\(frames.count) frames) + \(id).jpg")
}

func buildStillsMontage(id: String, images: [String], secPerImage: Double) {
    guard shouldBuild(id) else { return }
    print("Building \(id) (3D stills montage)...")
    let framesPerImg = Int(secPerImage * Double(FPS))
    var frames: [CGImage] = []
    var poster: CGImage?
    for rel in images {
        guard let img = loadImage("\(assetsDir)/\(rel)") else { continue }
        if poster == nil { poster = renderAspectFill(img, forceFill: true) }
        for f in 0..<framesPerImg {
            let progress = CGFloat(f) / CGFloat(max(1, framesPerImg - 1))
            let zoom = 1.0 + 0.06 * progress
            frames.append(renderAspectFill(img, zoom: zoom, forceFill: true))
        }
    }
    guard !frames.isEmpty else { return }
    writeMP4(frames: frames, to: "\(outDir)/\(id).mp4")
    if let p = poster { saveJPEG(p, to: "\(outDir)/\(id).jpg") }
    print("  -> \(id).mp4 (\(frames.count) frames) + \(id).jpg")
}

// 1. Firefly (Flagship Web + Lumo GIF montage)
buildGIFHighlight(id: "firefly", gifs: [
    ("firefly/gif_22_Final_Web.gif", 22),
    ("firefly/gif_24_FY大定_web.gif", 22),
    ("firefly/gif_01_Lumo_Page_Frame.gif", 18),
])

// 2. TikTok (3-clip highlight reel across Brand, DevDay & Promo)
buildVideoHighlight(id: "tiktok", clips: [
    ("tiktok/vid_01_file.mp4", 0.25, 1.8),
    ("tiktok/vid_02_file.mp4", 0.30, 1.6),
    ("tiktok/vid_04_file.mp4", 0.25, 1.6),
])

// 3. Ant Fortune
buildVideoHighlight(id: "ant-fortune", clips: [
    ("ant-fortune/vid_01_file.mp4", 0.20, 4.5),
])

// 4. GTN9
buildVideoHighlight(id: "gtn9", clips: [
    ("gtn9/vid_01_file.mp4", 0.28, 4.8),
], posterOverride: "gtn9/img_01_gtn9.jpg")

// 5. MASOOMAKE
buildVideoHighlight(id: "masoomake", clips: [
    ("masoomake/vid_01_file.mp4", 0.30, 4.8),
], posterOverride: "masoomake/img_01_Masoo.jpg")

// 6. BeStar (Direction A Textured + Direction B Long)
buildVideoHighlight(id: "bestar", clips: [
    ("bestar/vid_01_file.mp4", 0.20, 2.4),
    ("bestar/vid_03_file.mp4", 0.20, 2.4),
])

// 7. Flipos
buildVideoHighlight(id: "flipos", clips: [
    ("flipos/vid_01_file.mp4", 0.15, 4.6),
], posterOverride: "flipos/img_02_filpos_cover.jpg")

// 8. Jollying (4 flagship feature GIF loops stitched)
buildGIFHighlight(id: "jollying", gifs: [
    ("jollying/gif_01_Frame.gif", 16),
    ("jollying/gif_02_Essential.gif", 16),
    ("jollying/gif_03_Couple.gif", 16),
    ("jollying/gif_04_Lock_info.gif", 16),
], posterOverride: "jollying/img_01_logo_normal__0-00-00-06__edited.jpg")

// 9. CA22 (Main Trailer + Teaser)
buildVideoHighlight(id: "ca22", clips: [
    ("ca22/vid_04_file.mp4", 0.30, 2.6),
    ("ca22/vid_03_file.mp4", 0.25, 2.2),
])

// 10. Playground 3D (6 flagship Cinema 4D renders with subtle motion)
buildStillsMontage(id: "playground-3d", images: [
    "playground-3d/img_03_51ca5b_083ca79935ec4488823bb3f33faac329_mv2.png",
    "playground-3d/img_06_51ca5b_190c766563b742b886159cc34de8c903_mv2.png",
    "playground-3d/img_07_51ca5b_1dd4eadc7d214bc7a673c89e2c9e32f9_mv2.png",
    "playground-3d/img_08_51ca5b_6de7b7e32cec41bfa441ec6a2c9a2497_mv2.png",
    "playground-3d/img_09_51ca5b_7db73bc8d72c4afa95d2f2854a218fac_mv2.jpg",
    "playground-3d/img_02_51ca5b_079f33d45ed444849078651b350e8065_mv2.jpg",
], secPerImage: 0.85)

// 11. Creative Repo (Rhine Lab + PAOPAO + Motion Poster)
buildVideoHighlight(id: "repo-proposals", clips: [
    ("repo-proposals/vid_08_file.mp4", 0.25, 1.8),
    ("repo-proposals/vid_13_file.mp4", 0.25, 1.8),
    ("repo-proposals/vid_03_file.mp4", 0.20, 1.6),
])

print("All 11 case study previews generated successfully!")
