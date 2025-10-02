import { jsPDF } from 'jspdf';

interface Order {
  order_number: string;
  created_at: string;
  customer?: {
    name: string;
  };
  table?: string;
  cart: Array<{
    name: string;
    quantity: number;
    options?: Array<{
      name: string;
      quantity?: number;
    }>;
  }>;
  notes?: string;
}

export const generateOrderPdf = (order: Order) => {
  const doc = new jsPDF({
    unit: 'mm',
    format: [80, 150]
  });

  doc.setFont('courier', 'normal');
  doc.setFontSize(10);

  doc.text(`${order.customer?.name || 'Cliente'}`, 5, 10);
  doc.text(`#${order.order_number}`, 5, 15);
  doc.text(new Date(order.created_at).toLocaleString('es-GT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }), 5, 20);

  if (order.table) {
    doc.text(`Para delivery ${order.table}`, 5, 25);
  }

  doc.line(5, 30, 75, 30);

  doc.setFontSize(12);
  doc.text('MOSTRADOR', 40, 35, { align: 'center' });
  doc.setFontSize(10);

  let yPosition = 45;
  order.cart.forEach(item => {
    doc.text(`${item.quantity}x ${item.name.toUpperCase()}`, 10, yPosition);
    yPosition += 5;

    if (item.options) {
      item.options.forEach(opt => {
        const quantity = opt.quantity || 1;
        doc.text(`   ${quantity}x ${opt.name}`, 15, yPosition);
        yPosition += 5;
      });
    }
  });

  if (order.notes) {
    yPosition += 5;
    doc.text(`NOTA: ${order.notes}`, 5, yPosition);
  }

  yPosition += 10;
  doc.setFontSize(8);
  doc.text('Gracias por su preferencia', 40, yPosition, { align: 'center' });

  doc.save(`ticket_${order.order_number}.pdf`);
};