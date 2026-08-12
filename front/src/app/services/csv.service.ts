import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CsvService {
  constructor() {}

  exportToCsv(data: any[], fileName: string) {
    const csvData = this.convertToCsv(data);
    const a = document.createElement('a');
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    a.remove();
  }

  private convertToCsv(data: any[]) {
    const csvArray = [];
    const keys = Object.keys(data[0]);

    csvArray.push(keys.join(','));

    data.forEach((item) => {
      const values = keys.map((key) => {
        const value = item[key] ? item[key] : '';
        return `"${value}"`;
      });
      csvArray.push(values.join(','));
    });

    return csvArray.join('\r\n');
  }
}
