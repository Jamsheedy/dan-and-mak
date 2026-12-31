// Settings for the cabin page. This file is public: never put a password or key in it.
window.STAY = {
  // Address of the Google Apps Script web app that takes requests (SETUP.md section 10).
  // Empty means requests are not open yet and the buttons say so.
  api: "https://script.google.com/macros/s/AKfycbzv2L3xcb1CU1VQvcELF83xJN2GbyjEtnP3KtaQ6zg1llHsUzRy3iUMqop14WEsKTlJ/exec",
  // While api is empty: true lets people try the whole form, with a notice that nothing is saved.
  // false shows "Requests open soon" instead. Ignored once api is set.
  preview: false,
  // The wedding website on Minted. The menu and the links back use it.
  site: "https://dan-and-mak.minted.us"
};
