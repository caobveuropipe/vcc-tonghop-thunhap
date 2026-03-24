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
  };
}


function capquyen(col){
  var rng = 'Home!A1:L';
  var regionValues = readData(phanquyenId,rng);
  Logger.log(regionValues)
  var output = false;
  regionValues.forEach(function(v){
    if(v[0] == userEmail && v[col] == 'On'){output = true};
  });
  return output;
}

