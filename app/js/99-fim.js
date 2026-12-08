  leveCheck(performance.now() - INIT_T0);
  loadPH().then(() => {
    if (PH.size) {
      album();
      zone();
      golpes();
    }
  });
}
