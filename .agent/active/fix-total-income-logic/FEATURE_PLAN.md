# Feature Plan: Add Total Income and Summary for Detail Table

This feature aims to enhance the Income Report by adding a "Total Income" (Tổng TN) column to both the Summary and Detail tables and providing a summary section for the Detail Table similar to the existing one for the Summary Table.

## Proposed Changes

### 1. Data Processing Logic (`Client/pgReportJs.html`)
- **Modify `pgReportJs_TongHopThuNhap_NS_TheoKyVaMaNS`**:
    - Add "Tổng TN" to the header array.
    - For each row, calculate "Tổng TN" as the sum of all income components EXCEPT "Lương target".
    - Append the calculated "Tổng TN" to each row.
- **Modify `pgReportJs_TongHopThuNhap_Total_JS`**:
    - Add "Tổng TN" to the header array before "SỐ NS".
    - For each row, calculate "Tổng TN" (sum of components except "Lương target").
    - Insert "Tổng TN" before "SỐ NS" in each row.

### 2. Summary Table Rendering (`Client/pgReportJs.html`)
- **Update `pgReportJs_taoBangTongHop`**:
    - The `DataTable` initialization already has `footerCallback` and `updateSummaryTable`.
    - Since "Tổng TN" is now a part of the data rows, `updateSummaryTable` needs to handle it.
    - Currently, `updateSummaryTable` manually calculates "Tổng TN" in the UI (lines 1566-1575). This logic might need adjustment if "Tổng TN" is already in the data rows.
    - Actually, it's better to keep the calculation in the data row for export/viewing, and the summary section can just display the sum/average of that column.

### 3. Detail Table Rendering (`Client/pgReportJs.html`)
- **Update `pgReportJs_taoBangChiTiet`**:
    - Add a `footerCallback` to the DataTable initialization for `#dataTableDetailRep`.
    - Create a new function `pgReportJs_updateDetailSummaryTable` (similar to `updateSummaryTable`) to populate `#detail_summaryHtml_table`.
    - This summary should show "Trung Bình" and "Tổng cộng" for all numeric columns (Income types and "Tổng TN").

### 4. Calculation Rule
- "Tổng TN" = Sum of all income types (e.g., Lương CĐ, Hoa hồng, Lương HS, etc.) **excluding** "Lương target".

## Detailed Implementation Steps

### Phase 1: Update Data Pivoting
- [ ] Edit `pgReportJs_TongHopThuNhap_NS_TheoKyVaMaNS` to calculate and append "Tổng TN".
- [ ] Edit `pgReportJs_TongHopThuNhap_Total_JS` to calculate and insert "Tổng TN".

### Phase 2: Update Summary Table UI
- [ ] Update `updateSummaryTable` to use the pre-calculated "Tổng TN" from the data if possible, or ensure it aligns with the new column structure.
- [ ] Ensure the number formatting applies to the new column.

### Phase 3: Update Detail Table UI
- [ ] Add `footerCallback` to `#dataTableDetailRep` in `pgReportJs_taoBangChiTiet`.
- [ ] Implement `pgReportJs_updateDetailSummaryTable` to render the summary above the detail table.
- [ ] Ensure number formatting and column alignment.

## Risk Assessment
- Column index shifting: Many parts of the code use hardcoded indices (e.g., `colIndex >= 6` or `colIndex >= 9`). These must be updated carefully.
- Performance: Summing values in large datasets on the client side.

## Verification Plan
- Check if "Tổng TN" column appears in both tables.
- Verify "Tổng TN" calculation: `Total - Lương target`.
- Check if the summary section appears above the Detail table modal.
- Verify export to Excel includes the "Tổng TN" column.
