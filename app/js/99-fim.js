  loadPH().then(() => {
    if (PH.size) {
      album();
      zone();
      golpes();
    }
  });
}
