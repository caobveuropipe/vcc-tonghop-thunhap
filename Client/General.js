//KHAI BÁO
const phanquyenId = LibLink.idFileMaster;

//const userEmail = LibLink.emailUser;
const userEmail = Session.getActiveUser().getEmail();//LibLink.emailUser

var idsFileChot = LibLink.idsThuNhapFileA;

var idsFileB = LibLink.idsThuNhapFileB;

var idsDataThangFileA = LibLink.idsDataNhanSuTheoThangFileA;


function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function getNormalizedUserEmail() {
  return normalizeEmail(Session.getActiveUser().getEmail());
}

function parsePermissionList(value) {
  return String(value || '')
    .split(';')
    .map(function (item) { return String(item || '').trim(); })
    .filter(function (item) { return item !== ''; });
}

function buildPermissionLookup(list) {
  var lookup = {};
  parsePermissionList(list).forEach(function (item) {
    lookup[String(item).toLowerCase()] = true;
  });
  return lookup;
}

function findPermissionRow(values, email) {
  var normalizedEmail = normalizeEmail(email);
  for (var i = 0; i < values.length; i++) {
    if (normalizeEmail(values[i][0]) === normalizedEmail) {
      return values[i];
    }
  }
  return null;
}


function render(file,argsObject){
  var tmpHtml = HtmlService.createTemplateFromFile(file);

  if(argsObject){
    var keys = Object.keys(argsObject);

    keys.forEach(function(key){
      tmpHtml[key] = argsObject[key];
    });
  }
  
  return tmpHtml.evaluate().setTitle('VCC MIS V2.0').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}


var Route = {};
Route.path = function(route,callback){
  Route[route] = callback;
}


//function doGet(e){
    //return render('pgReportHtml');
  
//}
function doGet(e){
  var checked = capquyen(11);
  if(checked){
    return render('pgReportHtml','');
  }

  return HtmlService.createHtmlOutput('B\u1ea1n kh\u00f4ng c\u00f3 quy\u1ec1n truy c\u1eadp ch\u1ee9c n\u0103ng n\u00e0y.')
    .setTitle('VCC MIS V2.0');
}


function capquyen(col){
  var rng = 'Home!A1:L';
  var regionValues = readData(phanquyenId,rng);
  var permissionRow = findPermissionRow(regionValues, getNormalizedUserEmail());
  return !!(permissionRow && String(permissionRow[col] || '').trim() === 'On');
}
