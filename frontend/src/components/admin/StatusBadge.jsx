const colors = {
  'Delivered': 'bg-green-100 text-green-800',
  'Completed': 'bg-green-100 text-green-800',
  'Active': 'bg-green-100 text-green-800',
  'Published': 'bg-green-100 text-green-800',
  'Paid': 'bg-green-100 text-green-800',
  'Shipped': 'bg-blue-100 text-blue-800',
  'In Production': 'bg-blue-100 text-blue-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  'Processing': 'bg-blue-100 text-blue-800',
  'Manufacturing': 'bg-amber-100 text-amber-800',
  'Pending': 'bg-amber-100 text-amber-800',
  'Draft': 'bg-neutral-100 text-neutral-700',
  'New': 'bg-purple-100 text-purple-800',
  'Hot Lead': 'bg-orange-100 text-orange-800',
  'Qualified': 'bg-teal-100 text-teal-800',
  'Site Visit': 'bg-indigo-100 text-indigo-800',
  'Won': 'bg-green-100 text-green-800',
  'Lost': 'bg-red-100 text-red-800',
  'Cancelled': 'bg-red-100 text-red-800',
  'Out of stock': 'bg-red-100 text-red-800',
  'Low stock': 'bg-amber-100 text-amber-800',
  'In stock': 'bg-green-100 text-green-800',
  'Open': 'bg-blue-100 text-blue-800',
  'Resolved': 'bg-green-100 text-green-800',
  'Urgent': 'bg-red-100 text-red-800',
  'High': 'bg-orange-100 text-orange-800',
  'Medium': 'bg-amber-100 text-amber-800',
  'Low': 'bg-neutral-100 text-neutral-700',
};

export default function StatusBadge({ status }) {
  const c = colors[status] || 'bg-neutral-100 text-neutral-700';
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest px-2 py-0.5 rounded ${c}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60"/>
      {status}
    </span>
  );
}
