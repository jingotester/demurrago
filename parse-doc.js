export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Simulated parsed values from a PDF or DOCX
    res.status(200).json({
      vesselName: "MV Example",
      laytimeAllowed: "72",
      dailyRate: "15000",
      currency: "USD",
      norTendered: "2024-08-01 08:00 UTC",
      norAccepted: "2024-08-01 12:00 UTC",
      allFast: "2024-08-01 16:30 UTC",
      startDischarge: "2024-08-01 17:00 UTC",
      endDischarge: "2024-08-03 20:15 UTC",
      unberthTime: "2024-08-04 06:00 UTC",
      portOfOperation: "Singapore"
    });
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
