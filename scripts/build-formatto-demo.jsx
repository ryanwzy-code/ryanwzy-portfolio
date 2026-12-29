(function () {
  app.beginSuppressDialogs();
  try {
    var proj = app.newProject();
    var W = 1920, H = 1080, FPS = 30, DUR = 6.0;
    var comp = proj.items.addComp("demo_formatto", W, H, 1.0, DUR, FPS);

    // Studio dark backdrop
    comp.layers.addSolid([0.045, 0.048, 0.062], "BG", W, H, 1.0, DUR);

    var base = "/Users/ryan.ziyuan.wang/Desktop/Personal Files/Personal Project/Formatto/DesignQA/";
    var shots = [
      { path: base + "import-function-entry-flow/01-startup-import.png", label: "01 · IMPORT", t0: 0.0, t1: 1.5, s0: 78, s1: 83 },
      { path: base + "import-function-entry-flow/02-function-choice.png", label: "02 · CHOOSE WORKFLOW", t0: 1.5, t1: 3.0, s0: 78, s1: 83 },
      { path: base + "import-function-entry-flow/03-export-workspace.png", label: "03 · CONVERT & LIVE PREVIEW", t0: 3.0, t1: 4.5, s0: 66, s1: 71 },
      { path: base + "import-and-parameter-simplification/06-after-output-webp-static.png", label: "04 · OUTPUT RECEIPT", t0: 4.5, t1: 6.0, s0: 66, s1: 71 }
    ];

    for (var i = 0; i < shots.length; i++) {
      var s = shots[i];
      var f = new File(s.path);
      if (!f.exists) continue;
      var item = proj.importFile(new ImportOptions(f));
      var layer = comp.layers.add(item);
      layer.name = "SHOT_" + i;
      layer.inPoint = s.t0;
      layer.outPoint = s.t1;

      // Fit cleanly inside 1920x1080 with generous studio breathing room
      var fitScale = Math.min((W * 0.82) / item.width, (H * 0.78) / item.height) * 100;
      var sc = layer.property("Scale");
      sc.setValueAtTime(s.t0, [fitScale * 0.97, fitScale * 0.97]);
      sc.setValueAtTime(s.t1, [fitScale * 1.03, fitScale * 1.03]);

      var pos = layer.property("Position");
      pos.setValueAtTime(s.t0, [960, 578]);
      pos.setValueAtTime(s.t0 + 0.25, [960, 562]);
      pos.setValueAtTime(s.t1, [960, 556]);

      var op = layer.property("Opacity");
      op.setValueAtTime(s.t0, 0);
      op.setValueAtTime(s.t0 + 0.16, 100);
      op.setValueAtTime(s.t1 - 0.12, 100);
      op.setValueAtTime(s.t1, 0);

      // Subtle step caption at top
      var txt = comp.layers.addText(s.label);
      var td = txt.property("Source Text").value;
      td.fontSize = 30;
      td.fillColor = [0.76, 0.96, 0.24];
      td.justification = ParagraphJustification.CENTER_JUSTIFY;
      txt.property("Source Text").setValue(td);
      txt.property("Position").setValue([960, 74]);
      txt.inPoint = s.t0;
      txt.outPoint = s.t1;
    }

    var outFile = new File("/tmp/formatto_demo.aep");
    proj.save(outFile);
  } catch (err) {
    var lf = new File("/tmp/formatto_err.log");
    lf.open("w");
    lf.write(err.toString() + " @ line " + err.line);
    lf.close();
  }
  app.endSuppressDialogs(false);
})();
