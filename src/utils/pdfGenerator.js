import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateReceiptPDF = (order, user) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFillColor(217, 119, 6); // Amber-600
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('COURTS FURNITURE', 105, 25, { align: 'center' });
  
  // Receipt Info
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.text(`Receipt No: #${order.id}`, 20, 60);
  doc.text(`Date: ${new Date(order.date).toLocaleDateString()}`, 20, 70);
  doc.text(`Customer: ${user.name}`, 20, 80);
  doc.text(`Email: ${user.email}`, 20, 90);
  doc.text(`Status: ${order.status}`, 20, 100);
  
  // Table
  const tableData = order.items.map(item => [
    item.name,
    item.quantity || 1, // quantity xa bhane, natra 1
    `Rs. ${item.price.toLocaleString()}`,
    `Rs. ${((item.price || 0) * (item.quantity || 1)).toLocaleString()}`
  ]);
  
  autoTable(doc, {
    startY: 110,
    head: [['Product', 'Qty', 'Unit Price', 'Total']],
    body: tableData,
    foot: [['', '', 'Grand Total:', `Rs. ${order.total.toLocaleString()}`]],
    theme: 'grid',
    headStyles: { fillColor: [217, 119, 6] },
    footStyles: { fillColor: [254, 243, 199], textColor: 0, fontStyle: 'bold' }
  });
  
  // Footer
  const finalY = doc.lastAutoTable?.finalY ? doc.lastAutoTable.finalY + 20 : 150;
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('Thank you for shopping with COURTS Furniture!', 105, finalY, { align: 'center' });
  doc.text('www.courts.com | support@courts.com', 105, finalY + 10, { align: 'center' });
  doc.text('Returns accepted within 7 days with original receipt.', 105, finalY + 20, { align: 'center' });
  
  // Save
  doc.save(`COURTS-Receipt-${order.id}.pdf`);
};