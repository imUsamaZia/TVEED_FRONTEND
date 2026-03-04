import { swalPopupEnums } from "@/enums/app.enums";
import Swal, { SweetAlertIcon } from "sweetalert2";

const getSpreadsheetIdFromUrl = (url) => {
  const regex = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

const fetchGoogleSheetData = async (sheetUrl) => {
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY;

  const spreadsheetId = getSpreadsheetIdFromUrl(sheetUrl);
  if (!spreadsheetId) {
    await Swal.fire({
      icon: swalPopupEnums.icon.ERROR as SweetAlertIcon,
      title: `Invalid Google Sheets URL`,
      confirmButtonColor: "#5b6199",
    });
    return { sheetName: "", values: [] };
  }

  const metadataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?key=${apiKey}`;
  const metadataResponse = await fetch(metadataUrl);
  const metadata = await metadataResponse.json();

  if (!metadata.sheets || metadata.sheets.length === 0) {
    await Swal.fire({
      icon: swalPopupEnums.icon.ERROR as SweetAlertIcon,
      title: `Google sheet is private or not available.`,
      confirmButtonColor: "#5b6199",
    });
    return { sheetName: "", values: [] };
  }

  const dataPromises = metadata.sheets.map(async (sheet) => {
    const sheetName = sheet.properties.title;
    const range = `${sheetName}!A1:Z1`;
    const dataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?key=${apiKey}`;

    const dataResponse = await fetch(dataUrl);
    const data = await dataResponse.json();

    if (!data.values) {
      await Swal.fire({
        icon: swalPopupEnums.icon.ERROR as SweetAlertIcon,
        title: `No data found in google sheet first row.`,
        confirmButtonColor: "#5b6199",
      });
    }
    return { sheetName, values: data.values || [] };
  });

  const allData = await Promise.all(dataPromises);
  return allData;
};

export default fetchGoogleSheetData;
