import * as XLSX from 'xlsx';

/**
 * Exports nickname and avatar data to an Excel file
 * @param items Array of items with name and avatar properties
 * @param type Type of items (human or pet)
 */
export function exportToExcel(items: Array<{ name: string; avatar: string }>, type: 'human' | 'pet'): void {
  // Create a new workbook
  const wb = XLSX.utils.book_new();
  
  // Create data for the main worksheet with names and avatar data URLs
  const exportData = items.map((item, index) => ({
    'No.': index + 1,
    'Nickname': item.name,
    'Avatar Data URL': item.avatar
  }));
  
  // Create the main worksheet
  const ws = XLSX.utils.json_to_sheet(exportData);
  
  // Set column widths for better readability
  ws['!cols'] = [
    { wch: 5 },    // No. column width
    { wch: 20 },   // Nickname column width
    { wch: 80 }    // Avatar Data URL column width
  ];
  
  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(wb, ws, 'Nicknames and Avatars');
  
  // Generate a filename with current date and time
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.]/g, '-').substring(0, 19);
  const filename = `${type}-nicknames-avatars-${timestamp}.xlsx`;
  
  // Write the workbook and trigger download
  XLSX.writeFile(wb, filename);
}
