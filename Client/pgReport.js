function getDropdownList(range) {
  var list = readData(phanquyenId, range);
  return list;
}
function getDropListWithEmail() {
  const ss = SpreadsheetApp.openById(phanquyenId);
  const sh = ss.getSheetByName('IncomeOfEmployee');
  if (!sh) throw new Error('Không tìm thấy sheet "IncomeOfEmployee".');

  const emailUser = getNormalizedUserEmail();
  if (!emailUser) return [];

  const lastRow = sh.getLastRow();
  if (lastRow < 1) return [];

  // Lấy dữ liệu A:C
  const data = sh.getRange(1, 1, lastRow, 3).getValues(); // [ [A,B,C], ... ]

  const row = data.find(r => String(r[0]).trim().toLowerCase() === emailUser);
  if (!row) return [];
  const items = String(row[2] || '')
    .split(';')
    .map(s => s.trim())
    .filter(Boolean);
  return items.map(v => [v]);
}
function testGetDropList() {
  //var range = "Master!D2:D"
  //Logger.log(getDropdownList(range))
  Logger.log(getDropListWithEmail())
}


function readData(spreadsheetId, range) {
  var result = Sheets.Spreadsheets.Values.get(spreadsheetId, range);
  return result.values || [];
}

function pgReport_getPermissionContext() {
  console.log("[DEBUG] pgReport_getPermissionContext called");

  var normalizedUserEmail = getNormalizedUserEmail();
  console.log("[DEBUG] Looking for userEmail:", normalizedUserEmail);

  if (!normalizedUserEmail) {
    throw new Error("Khong xac dinh duoc email nguoi dung.");
  }

  if (!normalizedUserEmail) {
    throw new Error("KhÃ´ng xÃ¡c Ä‘á»‹nh Ä‘Æ°á»£c email ngÆ°á»i dÃ¹ng.");
  }

  var valuesPhanQuyen = pgReport_getRngPhanQuyen('IncomeOfEmployee').getValues();
  console.log("[DEBUG] IncomeOfEmployee total rows:", valuesPhanQuyen.length);

  var permissionRow = findPermissionRow(valuesPhanQuyen, normalizedUserEmail);
  if (!permissionRow) {
    throw new Error('Khong tim thay phan quyen cho email ' + normalizedUserEmail + '.');
  }
  if (!permissionRow) {
    throw new Error('KhÃ´ng tÃ¬m tháº¥y phÃ¢n quyá»n cho email ' + normalizedUserEmail + '.');
  }

  var rawPermissions = String(permissionRow[2] || '').trim();
  var parsedPermissions = parsePermissionList(rawPermissions);
  if (parsedPermissions.length === 0) {
    throw new Error('Email ' + normalizedUserEmail + ' chua duoc cap Khoi nao.');
  }
  if (parsedPermissions.length === 0) {
    throw new Error('Email ' + normalizedUserEmail + ' chÆ°a Ä‘Æ°á»£c cáº¥p Khá»‘i nÃ o.');
  }

  return {
    email: normalizedUserEmail,
    raw: rawPermissions,
    list: parsedPermissions,
    lookup: buildPermissionLookup(rawPermissions)
  };
}

function testData() {
  var strKhoi = "Bizfly Cloud";
  var strThang = "T11.2024;T12.2024";
  //var data = pgHieuSuat_GetDataChiTiet(strKhoi, strThang);
  var ketqua = pgHieuSuat_GetDataChiTiet(strKhoi, strThang);
  var data = ketqua.rows;
  Logger.log(data)
  var sheet = SpreadsheetApp.openById('1iIzb60ud2mtS0ELb3sIGGKfsdr1OahRVcZ-h-NfpJNs').getSheetByName('DataLuong');

  if (data && data.length > 0) {
    sheet.getRange(1, 1, data.length, data[0].length).setValues(data);
  } else {
    Logger.log("Không có dữ liệu để ghi");
  }
}

// === HÀM TEST DEBUG - CHẠY TỪ APPS SCRIPT EDITOR ===
function testDebugGetData() {
  Logger.log("========== TEST DEBUG START ==========");

  // Kiểm tra LibLink
  try {
    Logger.log("[TEST] LibLink.idFileMaster: " + LibLink.idFileMaster);
    Logger.log("[TEST] LibLink.idsThuNhapFileA: " + JSON.stringify(LibLink.idsThuNhapFileA));
    Logger.log("[TEST] LibLink.idsThuNhapFileB: " + JSON.stringify(LibLink.idsThuNhapFileB));
    Logger.log("[TEST] LibLink.idsDataNhanSuTheoThangFileA: " + JSON.stringify(LibLink.idsDataNhanSuTheoThangFileA));
  } catch (e) {
    Logger.log("[TEST] ERROR accessing LibLink: " + e.toString());
  }

  // Kiểm tra email
  try {
    var email = Session.getActiveUser().getEmail();
    Logger.log("[TEST] Current user email: " + email);
  } catch (e) {
    Logger.log("[TEST] ERROR getting email: " + e.toString());
  }

  // Kiểm tra phân quyền
  try {
    var strPhanQuyen = pgReport_getStrPhanQuyen();
    Logger.log("[TEST] strPhanQuyen: " + strPhanQuyen);
  } catch (e) {
    Logger.log("[TEST] ERROR getting phanQuyen: " + e.toString());
  }

  // Test gọi hàm chính với giá trị mẫu
  // THAY ĐỔI GIÁ TRỊ NÀY CHO PHÙ HỢP VỚI DỮ LIỆU CỦA BẠN
  var testKhoi = "Bizfly Cloud"; // Thay bằng tên Khối bạn muốn test
  var testThang = "T12.2025";    // Thay bằng tháng bạn muốn test

  Logger.log("[TEST] Calling pgHieuSuat_GetDataChiTiet with:");
  Logger.log("  - Khối: " + testKhoi);
  Logger.log("  - Tháng: " + testThang);

  try {
    var result = pgHieuSuat_GetDataChiTiet(testKhoi, testThang);
    Logger.log("[TEST] Result received:");
    Logger.log("  - result keys: " + (result ? Object.keys(result).join(", ") : "null"));
    Logger.log("  - result.rows length: " + (result && result.rows ? result.rows.length : "N/A"));
    Logger.log("  - result.debug: " + JSON.stringify(result ? result.debug : null));
  } catch (e) {
    Logger.log("[TEST] EXCEPTION: " + e.toString());
    Logger.log("[TEST] Stack: " + e.stack);
  }

  Logger.log("========== TEST DEBUG END ==========");
}

// === HÀM TEST ĐƠN GIẢN - GỌI TỪ CLIENT ĐỂ KIỂM TRA TRUYỀN DATA ===
function testSimpleReturn() {
  console.log("[TEST] testSimpleReturn called");
  return {
    result: [["Header1", "Header2"], ["Data1", "Data2"], ["Data3", "Data4"]],
    debug: { message: "Test thành công!", timestamp: new Date().toISOString() }
  };
}

// === HÀM TEST VỚI DỮ LIỆU THỰC NHƯNG GIỚI HẠN SỐ DÒNG ===
function pgHieuSuat_GetDataChiTiet_Limited(khoiSelect, thangSelect, maxRows) {
  console.log("========== pgHieuSuat_GetDataChiTiet_Limited START ==========");
  console.log("[DEBUG] Input - khoiSelect:", khoiSelect);
  console.log("[DEBUG] Input - thangSelect:", thangSelect);
  console.log("[DEBUG] Input - maxRows:", maxRows);

  try {
    var fullResult = pgReport_GetData(khoiSelect, thangSelect);

    if (!fullResult || !fullResult.rows) {
      return {
        headers: [],
        rows: [],
        debug: { error: "Không có dữ liệu" }
      };
    }

    // Giới hạn số dòng trả về
    var limitedRows = maxRows || 100;
    var limitedResult = fullResult.rows.slice(0, limitedRows);

    console.log("[DEBUG] Full result rows:", fullResult.rows.length);
    console.log("[DEBUG] Limited to:", limitedResult.length);

    return {
      headers: fullResult.headers || [],
      rows: limitedResult,
      debug: {
        fullRowCount: fullResult.rows.length,
        returnedRowCount: limitedResult.length,
        limited: true
      }
    };

  } catch (e) {
    console.log("[DEBUG] EXCEPTION:", e.toString());
    return {
      headers: [],
      rows: [],
      debug: { error: e.toString() }
    };
  }
}


function pgReport_GetData(strKhoi, strThang) {
  // === DEBUG LOG START ===
  console.log("========== pgReport_GetData DEBUG ==========");
  console.log("[DEBUG] Input - strKhoi:", strKhoi);
  console.log("[DEBUG] Input - strThang:", strThang);
  console.log("[DEBUG] Current userEmail:", getNormalizedUserEmail());
  // === DEBUG LOG END ===

  if (!strKhoi || !String(strKhoi).trim()) {
    throw new Error('Vui long chon Khoi truoc khi xem bao cao.');
  }
  if (!strThang || !String(strThang).trim()) {
    throw new Error('Vui long chon thoi gian truoc khi xem bao cao.');
  }

  // Định nghĩa tên các cột
  var columnHeaders = [
    "Tháng",
    "Khối",
    "BU",
    "Phòng ban",
    "Bộ phận",
    "Nhóm/Team",
    "Line nhân sự",
    "Mã nhân sự",
    "Họ tên",
    "Loại thu nhập",
    "Số tiền"
  ];

  var khoiSel = [String(strKhoi).trim().toLowerCase()];
  console.log("[DEBUG] khoiSel (lowercase):", khoiSel);

  var thangSel = String(strThang).split(';').map(function (thang) { return thang.trim(); }).filter(Boolean);
  console.log("[DEBUG] thangSel:", thangSel);

  var yearsSet = new Set((String(strThang).match(/\d{4}/g) || []));
  console.log("[DEBUG] yearsSet:", Array.from(yearsSet));

  // Phân quyền
  var permissionContext = pgReport_getPermissionContext();
  var strPhanQuyen = permissionContext.raw;
  var permissionList = permissionContext.list;
  var permissionLookup = permissionContext.lookup;

  var isAllKhoi = (String(strKhoi).trim() === "Tất cả khối" || String(strKhoi).trim() === "ALL_KHOI");
  var khoiSel = [];

  if (isAllKhoi) {
    khoiSel = permissionList.map(function (k) { return String(k).trim().toLowerCase(); });
  } else {
    var lowerKhoi = String(strKhoi).trim().toLowerCase();
    if (!permissionLookup[lowerKhoi]) {
      throw new Error('Bạn không có quyền xem Khối "' + String(strKhoi).trim() + '".');
    }
    khoiSel = [lowerKhoi];
  }

  var result = [];
  var dataTeamTheoThang = [];

  // Bước 1: Lấy dữ liệu dataTeamTheoThang từ sheet
  console.log("[DEBUG] idsDataThangFileA:", JSON.stringify(idsDataThangFileA));
  for (var year in idsDataThangFileA) {
    console.log("[DEBUG] Checking year:", year, "- yearsSet.has(year):", yearsSet.has(year));
    if (yearsSet.has(year) && idsDataThangFileA[year]) {
      try {
        console.log("[DEBUG] Opening file for year", year, "- ID:", idsDataThangFileA[year]);
        var spreadsheet = SpreadsheetApp.openById(idsDataThangFileA[year]);
        ['SheetA', 'SheetB'].forEach(function (sheetName) {
          var sheet = spreadsheet.getSheetByName(sheetName);
          if (sheet) {
            var lastRow = sheet.getLastRow();
            console.log("[DEBUG] Sheet '", sheetName, "' lastRow:", lastRow);
            if (lastRow > 1) {
              var data = sheet.getRange(2, 1, lastRow - 1, 14).getValues();
              console.log("[DEBUG] Got", data.length, "rows from", sheetName);
              dataTeamTheoThang = dataTeamTheoThang.concat(data);
            }
          } else {
            console.log("[DEBUG] Sheet '", sheetName, "' NOT FOUND");
          }
        });
      } catch (e) {
        console.log("[DEBUG] ERROR opening file:", e.toString());
        Logger.log("Lỗi khi mở file: " + e);
      }
    }
  }
  console.log("[DEBUG] dataTeamTheoThang total rows:", dataTeamTheoThang.length);

  // Lọc dataTeamTheoThang theo strThang
  // Tách strThang thành mảng
  var arrThang = String(strThang).split(";").map(function (s) { return s.trim(); }).filter(Boolean);

  // Lọc dữ liệu
  dataTeamTheoThang = dataTeamTheoThang.filter(function (row) {
    return arrThang.includes(row[1]); // row[1] là tháng
  });

  var organizationCasingMap = {};
  function normalizeOrgField(val, defaultVal) {
    if (val === null || val === undefined || String(val).trim() === "") return defaultVal;
    var trimmed = String(val).trim();
    var upper = trimmed.toUpperCase();
    if (!organizationCasingMap[upper]) {
      organizationCasingMap[upper] = trimmed;
    }
    return organizationCasingMap[upper];
  }

  // Bước 2: Tách dataTeamTheoThang thành 2 phần
  var nhanSuMap = {}; // Phần 1: Thông tin nhân sự theo tháng + mã nhân sự
  var nhanSuLatestMap = {}; // Fallback khi thiếu dữ liệu theo tháng
  var dataLuongTarget = []; // Phần 2: Data lương target

  function buildNhanSuKey(thang, maNS) {
    return String(thang || '').trim() + '||' + String(maNS || '').trim();
  }

  dataTeamTheoThang.forEach(function (row) {
    var thang = row[1];
    var khoi = normalizeOrgField(row[2], 'Không có Khối');
    var maNS = row[6];
    var hoTen = row[7];
    var luongTarget = row[8];

    // Xử lý Lương target
    if (typeof luongTarget !== 'number' || isNaN(luongTarget)) {
      luongTarget = 0;
    }

    // Phần 1: Thông tin nhân sự
    var nhanSuInfo = {
      Khoi: khoi,
      BU: normalizeOrgField(row[9], 'Không có BU'),
      PhongBan: normalizeOrgField(row[3], 'Không có phòng ban'),
      BoPhan: normalizeOrgField(row[10], 'Không có bộ phận'),
      NhomTeam: normalizeOrgField(row[4], 'Không có phân nhóm'),
      LineNS: normalizeOrgField(row[5], 'Không có phân line NS')
    };
    nhanSuMap[buildNhanSuKey(thang, maNS)] = nhanSuInfo;
    nhanSuLatestMap[maNS] = nhanSuInfo;

    // Phần 2: Tạo record lương target nếu có giá trị
    if (luongTarget > 0) {
      dataLuongTarget.push([
        thang,          // Tháng
        khoi,           // Khối
        maNS,           // Mã nhân sự
        hoTen,          // Họ tên
        "Lương target", // Loại thu nhập
        "Lương target tháng " + thang, // Diễn giải
        luongTarget     // Số tiền
      ]);
    }
  });

  // Hàm xử lý chung cho cả dataThuNhap và dataLuongTarget
  var debugSkipReasons = { noMaNS: 0, noPhanQuyen: 0, noKhoiMatch: 0, added: 0 };
  var processedRowsTracker = new Set(); // Bộ lọc chống trùng lặp dữ liệu tuyệt đối

  function processData(dataSource, isLuongTarget) {
    var sourceLabel = isLuongTarget ? "LuongTarget" : "ThuNhap";
    console.log("[DEBUG] Processing", sourceLabel, "- total rows:", dataSource.length);

    for (var i = 0; i < dataSource.length; i++) {
      var row = dataSource[i];
      var thang = String(row[0] || '').trim();
      var khoi = String(row[1] || '').trim();
      var maNS = String(row[2] || '').trim();
      var hoTen = String(row[3] || '').trim();
      var loai = String(row[4] || '').trim();
      var dienGiai = String(row[5] || '').trim();
      var soTien = Math.floor(parseFloat(row[6]) || 0);

      if (!maNS) {
        debugSkipReasons.noMaNS++;
        continue;
      }

      // Tạo key định danh duy nhất cho dòng dữ liệu: Tháng + Mã NS + Loại TN + Diễn giải + Số tiền
      var rowKey = [thang, maNS, loai, dienGiai, soTien].join('||').toLowerCase();
      if (processedRowsTracker.has(rowKey)) {
        // console.log("[DEBUG] Skip duplicate row:", rowKey);
        continue;
      }

      if (!permissionLookup[khoi.toLowerCase()]) {
        debugSkipReasons.noPhanQuyen++;
        continue;
      }
      if (khoiSel.indexOf(khoi.toLowerCase()) === -1) {
        debugSkipReasons.noKhoiMatch++;
        continue;
      }

      var nhanSuInfo = nhanSuMap[buildNhanSuKey(thang, maNS)] || nhanSuLatestMap[maNS] || {
        Khoi: normalizeOrgField(khoi, ''),
        BU: '',
        PhongBan: '',
        BoPhan: '',
        NhomTeam: '',
        LineNS: ''
      };
      
      var displayKhoi = normalizeOrgField(khoi, nhanSuInfo.Khoi);

      result.push([
        thang,                                // Tháng
        displayKhoi,                          // Khối
        nhanSuInfo.BU,                        // BU
        nhanSuInfo.PhongBan,                  // Phòng ban
        nhanSuInfo.BoPhan,                    // Bộ phận
        nhanSuInfo.NhomTeam,                  // Nhóm/Team
        nhanSuInfo.LineNS,                    // Line nhân sự
        maNS,                                 // Mã nhân sự
        hoTen,                                // Họ tên
        loai,                                 // Loại thu nhập
        soTien                                // Số tiền
      ]);
      
      processedRowsTracker.add(rowKey);
      debugSkipReasons.added++;
    }
    console.log("[DEBUG]", sourceLabel, "status: added", debugSkipReasons.added, "rows. Final result length:", result.length);
  }

  // Bước 3 & 4: Xử lý từng nguồn dữ liệu
  function processFile(idsFile, monthSelections) {
    for (var year in idsFile) {
      if (yearsSet.has(year) && idsFile[year]) {
        try {
          var externalSpreadsheet = SpreadsheetApp.openById(idsFile[year]);

          for (var i = monthSelections.length - 1; i >= 0; i--) {
            var iThang = monthSelections[i];
            if (iThang.includes(year)) {
              var shDataThuNhap = externalSpreadsheet.getSheetByName(iThang);
              if (shDataThuNhap) {
                var lastRow = shDataThuNhap.getLastRow();
                var dataThuNhap = shDataThuNhap.getRange(1, 1, lastRow, 11).getValues();

                // Tạo mảng data thu nhập để xử lý
                var formattedData = [];
                for (var j = 1; j < dataThuNhap.length; j++) {
                  var row = dataThuNhap[j];
                  formattedData.push([
                    iThang,         // Tháng
                    row[2],         // Khối
                    row[3],         // Mã nhân sự
                    row[4],         // Họ tên
                    row[5],         // Loại thu nhập
                    row[6],         // Diễn giải
                    row[7]          // Số tiền
                  ]);
                }

                // Xử lý data thu nhập
                processData(formattedData, false);
              }
            }
          }
        } catch (e) {
          Logger.log("Lỗi khi xử lý file: " + e);
        }
      }
    }
  }

  // Xử lý lương target trước
  processData(dataLuongTarget, true);

  // Xử lý các file dữ liệu thu nhập
  processFile(idsFileChot, thangSel.slice());
  processFile(idsFileB, thangSel.slice());

  // === FINAL DEBUG LOG ===
  console.log("========== pgReport_GetData FINAL RESULT ==========");
  console.log("[DEBUG] Skip summary:", JSON.stringify(debugSkipReasons));

  if (result.length === 0) {
    console.warn("[DEBUG] WARNING: No data rows returned. Check filter and permissions.");
  }

  // [xem_all_khoi] Kiểm tra giới hạn dữ liệu trước khi trả về
  var MAX_ROWS_LIMIT = 50000;
  if (result.length > MAX_ROWS_LIMIT) {
    throw new Error('Hãy chọn 1 khối cụ thể vì dữ liệu bạn muốn xem quá lớn, vượt qua khỏi giới hạn của hệ thống (' + result.length + ' dòng).');
  }

  return {
    headers: columnHeaders,
    rows: result,
    debug: {
      strKhoi: strKhoi,
      khoiSel: khoiSel,
      strThang: strThang,
      thangSel: thangSel,
      yearsSet: Array.from(yearsSet),
      phanQuyen: strPhanQuyen,
      dataTeamTheoThang_Length: dataTeamTheoThang.length,
      dataLuongTarget_Length: dataLuongTarget.length,
      result_Length: result.length,
      skipReasons: debugSkipReasons
    }
  };

}

//TỔNG HỢP HIỆU SUẤT CHI TIẾT THEO NHÂN SỰ:
function pgHieuSuat_GetDataChiTiet(khoiSelect, thangSelect) {
  console.log("========== pgHieuSuat_GetDataChiTiet START ==========");
  console.log("[DEBUG] Input - khoiSelect:", khoiSelect);
  console.log("[DEBUG] Input - thangSelect:", thangSelect);

  // === BƯỚC 1: KIỂM TRA CÁC BIẾN TOÀN CỤC ===
  var debugInfo = {
    step: "init",
    khoiSelect: khoiSelect,
    thangSelect: thangSelect
  };

  try {
    // Kiểm tra LibLink
    debugInfo.step = "check_LibLink";
    console.log("[DEBUG] Checking LibLink...");

    if (typeof LibLink === "undefined") {
      console.log("[DEBUG] ERROR: LibLink is UNDEFINED!");
      return {
        result: [],
        debug: { error: "LibLink không được định nghĩa. Kiểm tra thư viện đã được liên kết chưa.", ...debugInfo }
      };
    }
    console.log("[DEBUG] LibLink exists. Keys:", Object.keys(LibLink).join(", "));
    debugInfo.libLinkExists = true;

    // Kiểm tra userEmail
    debugInfo.step = "check_userEmail";
    console.log("[DEBUG] Checking userEmail...");
    console.log("[DEBUG] userEmail value:", getNormalizedUserEmail());
    debugInfo.userEmail = getNormalizedUserEmail() || "(empty)";

    if (!getNormalizedUserEmail()) {
      console.log("[DEBUG] WARNING: userEmail is empty!");
    }

    // Kiểm tra các biến file ID
    debugInfo.step = "check_fileIds";
    console.log("[DEBUG] Checking file IDs...");
    console.log("[DEBUG] idsDataThangFileA:", JSON.stringify(idsDataThangFileA));
    console.log("[DEBUG] idsFileChot:", JSON.stringify(idsFileChot));
    console.log("[DEBUG] idsFileB:", JSON.stringify(idsFileB));
    console.log("[DEBUG] phanquyenId:", phanquyenId);

    debugInfo.idsDataThangFileA = idsDataThangFileA ? "defined" : "undefined";
    debugInfo.idsFileChot = idsFileChot ? "defined" : "undefined";
    debugInfo.idsFileB = idsFileB ? "defined" : "undefined";
    debugInfo.phanquyenId = phanquyenId || "(empty)";

    // === BƯỚC 2: GỌI HÀM CHÍNH ===
    debugInfo.step = "call_pgReport_GetData";
    console.log("[DEBUG] Calling pgReport_GetData...");

    var result = pgReport_GetData(khoiSelect, thangSelect);

    console.log("[DEBUG] pgReport_GetData returned:", result ? "Object with keys: " + Object.keys(result).join(", ") : "null/undefined");

    if (!result || !result.rows) {
      console.log("[DEBUG] Result is null or has no result property");
      debugInfo.step = "result_empty";
      return {
        headers: [],
        rows: [],
        debug: {
          error: "Không có dữ liệu hoặc xảy ra lỗi trong quá trình xử lý.",
          step: debugInfo.step,
          khoiSelect: debugInfo.khoiSelect,
          thangSelect: debugInfo.thangSelect,
          resultReceived: result
        }
      };
    }

    console.log("[DEBUG] Returning result with", result.rows.length, "rows");
    debugInfo.step = "success";
    debugInfo.rowCount = result.rows.length;

    // Merge debug info
      // Cập nhật debug (không dùng spread)
      if (debugInfo.step) result.debug.step = debugInfo.step;
      if (debugInfo.rowCount) result.debug.rowCount = debugInfo.rowCount;
      if (debugInfo.khoiSelect) result.debug.khoiSelect = debugInfo.khoiSelect;
      if (debugInfo.thangSelect) result.debug.thangSelect = debugInfo.thangSelect;

    return result;

  } catch (e) {
    console.log("[DEBUG] EXCEPTION caught at step:", debugInfo.step);
    console.log("[DEBUG] Exception message:", e.toString());
    console.log("[DEBUG] Stack trace:", e.stack);

    return {
      headers: [],
      rows: [],
      debug: {
        error: "Exception xảy ra: " + e.toString(),
        stack: e.stack,
        step: debugInfo.step,
        khoiSelect: debugInfo.khoiSelect,
        thangSelect: debugInfo.thangSelect
      }
    };
  }
}

// === HÀM DEBUG NHANH - CHẠY TỪ CLIENT ===
function pgHieuSuat_QuickDebug() {
  console.log("========== QUICK DEBUG START ==========");

  var debugResult = {
    timestamp: new Date().toISOString(),
    checks: {}
  };

  // Check 1: LibLink
  try {
    debugResult.checks.LibLink = typeof LibLink !== "undefined" ? "OK" : "UNDEFINED";
    if (typeof LibLink !== "undefined") {
      debugResult.checks.LibLink_keys = Object.keys(LibLink);
    }
  } catch (e) {
    debugResult.checks.LibLink = "ERROR: " + e.toString();
  }

  // Check 2: userEmail
  try {
    debugResult.checks.userEmail = getNormalizedUserEmail() || "(empty)";
    debugResult.checks.userEmail_fromSession = getNormalizedUserEmail() || "(empty)";
  } catch (e) {
    debugResult.checks.userEmail = "ERROR: " + e.toString();
  }

  // Check 3: File IDs
  try {
    debugResult.checks.phanquyenId = phanquyenId || "(empty)";
    debugResult.checks.idsDataThangFileA = idsDataThangFileA ? JSON.stringify(idsDataThangFileA) : "(undefined)";
    debugResult.checks.idsFileChot = idsFileChot ? JSON.stringify(idsFileChot) : "(undefined)";
    debugResult.checks.idsFileB = idsFileB ? JSON.stringify(idsFileB) : "(undefined)";
  } catch (e) {
    debugResult.checks.fileIds = "ERROR: " + e.toString();
  }

  // Check 4: Can open phanquyen file?
  try {
    if (phanquyenId) {
      var ss = SpreadsheetApp.openById(phanquyenId);
      debugResult.checks.phanquyenFile = "OK - " + ss.getName();
    } else {
      debugResult.checks.phanquyenFile = "SKIP - no ID";
    }
  } catch (e) {
    debugResult.checks.phanquyenFile = "ERROR: " + e.toString();
  }

  // Check 5: strPhanQuyen
  try {
    var strPQ = pgReport_getStrPhanQuyen();
    debugResult.checks.strPhanQuyen = strPQ ? strPQ.substring(0, 200) + "..." : "(empty)";
  } catch (e) {
    debugResult.checks.strPhanQuyen = "ERROR: " + e.toString();
  }

  console.log("========== QUICK DEBUG RESULT ==========");
  console.log(JSON.stringify(debugResult, null, 2));

  return debugResult;
}


function pgReport_getRngPhanQuyen(sheetName) {
  var ssPhanQuyen = SpreadsheetApp.openById(phanquyenId);
  var sheet = ssPhanQuyen.getSheetByName(sheetName);

  var lastRow = sheet.getLastRow(); // Lấy số hàng cuối cùng trong Sheet
  var rngPhanQuyen = sheet.getRange('A2:C' + lastRow); // Phạm vi của cột A (từ hàng 2 đến hàng cuối cùng)

  return rngPhanQuyen;
}


function pgReport_getStrPhanQuyen() {
  console.log("[DEBUG] pgReport_getStrPhanQuyen called");
  console.log("[DEBUG] Looking for userEmail:", getNormalizedUserEmail());

  var valuesPhanQuyen = pgReport_getRngPhanQuyen('IncomeOfEmployee').getValues();
  console.log("[DEBUG] IncomeOfEmployee total rows:", valuesPhanQuyen.length);

  // Log first 5 emails for debugging
  var sampleEmails = valuesPhanQuyen.slice(0, 5).map(function (row) { return row[0]; });
  console.log("[DEBUG] Sample emails in sheet:", JSON.stringify(sampleEmails));

  // Sử dụng indexOf để tìm kiếm email của người dùng trong mảng valuesPhanQuyen
  var rowIndex = valuesPhanQuyen.map(function (row) { return normalizeEmail(row[0]); }).indexOf(getNormalizedUserEmail());
  console.log("[DEBUG] rowIndex found:", rowIndex);

  if (rowIndex !== -1) { // Nếu tìm thấy email
    var stringValue = valuesPhanQuyen[rowIndex][2]; // Lấy giá trị tương ứng từ cột thứ 3 (index 2)
    console.log("[DEBUG] Phân quyền string (column C):", stringValue);
    return stringValue; // Trả về chuỗi phân quyền
  } else {
    console.log("[DEBUG] EMAIL NOT FOUND in IncomeOfEmployee!");
    return "Không tìm thấy chuỗi phân quyền cho email này"; // Trả về thông báo nếu không tìm thấy email
  }
}


//Phân quyền nút Tìm kiếm (getAllData)
function pgReport_getUserPermissionReport() {
  // Mở Google Sheet và chọn sheet "Admin"
  var ssPhanQuyen = SpreadsheetApp.openById(phanquyenId);
  var sheet = ssPhanQuyen.getSheetByName('Report');

  // Lấy tất cả dữ liệu trong phạm vi A2:B
  var data = sheet.getRange('A2:C').getValues();
  //var userEmail = Session.getActiveUser().getEmail();//LibLink.emailUser
  var normalizedUserEmail = getNormalizedUserEmail();
  console.log(normalizedUserEmail)
  Logger.log(normalizedUserEmail)
  // Duyệt qua các hàng dữ liệu để tìm email của người dùng
  for (var i = 0; i < data.length; i++) {
    var row = data[i];
    var email = normalizeEmail(row[0]);
    var permission = row[1];

    // Nếu email khớp, kiểm tra quyền và trả về giá trị phù hợp
    if (email === normalizedUserEmail) {
      if (permission === 'On') {
        return 'On';
      } else {
        return 'Off';
      }
    }
  }

  // Nếu không tìm thấy email, trả về 'Xem' mặc định
  return 'Off';
}

function testPermission() {
  //var userEmail = 'caobuivan@vccorp.vn'
  Logger.log(pgReport_getUserPermissionReport())
}
