# Feature Tasks: Add Total Income and Summary for Detail Table

## Phase 1: Data Pivoting Logic
- [x] Modify `pgReportJs_TongHopThuNhap_NS_TheoKyVaMaNS` in `pgReportJs.html` to add "Tổng TN" column.
- [x] Modify `pgReportJs_TongHopThuNhap_Total_JS` in `pgReportJs.html` to add "Tổng TN" column before "SỐ NS".

## Phase 2: Summary Table UI Enhancements
- [x] Update `pgReportJs_taoBangTongHop` column definitions to include the new "Tổng TN" column.
- [x] Update `updateSummaryTable` to handle the new column structure correctly.

## Phase 3: Detail Table UI Enhancements
- [x] Add `footerCallback` to `#dataTableDetailRep` initialization in `pgReportJs_taoBangChiTiet`.
- [x] Implement `pgReportJs_updateDetailSummaryTable` to render summary above the Detail table.
- [x] Ensure number formatting (right alignment, commas) for the new column in Detail table.

## Phase 4: Final Review & Testing
- [x] Verify "Tổng TN" calculation matches "Total - Lương target".
- [x] Verify both tables have the "Tổng TN" column and appropriate summaries.
- [x] Verify Excel export contains the "Tổng TN" column.

## Execution Log
- [2026-05-08] Initialized feature plan and tasks.
- [2026-05-08] Refactored `pgReportJs.html` to fix code corruption.
- [2026-05-08] Implemented "Tổng TN" column in Detail and Summary tables.
- [2026-05-08] Standardized calculation: `Σ(Income) - Lương target`.
- [2026-05-08] Added dynamic detail summary table (totals and averages).
- [2026-05-08] Verified UI integrity and DataTables export configuration.
- [2026-05-15] Explicitly excluded "Target" and "Lương target" from Total Income calculations.
- [2026-05-15] Fixed bug in Summary Table where "TỔNG TN" column was included in its own sum calculation.
- [2026-05-15] Removed redundant manual "Tổng TN" column from Summary Table UI as it is already included in the data-driven columns.
- [2026-05-15] Added condition to "Số NS" calculation: Only count unique employees who have at least one record of "Lương CĐ" > 0. Applied this to both Summary table and Org Tree.
