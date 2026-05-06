import { ClipboardList } from 'lucide-react';

export default function TodoHeader() {
  return (
    <header className="flex items-center gap-3 mb-6">
      <ClipboardList className="w-8 h-8 text-blue-600" />
      <h1 className="text-2xl font-bold text-gray-900">AI Todo Pro</h1>
    </header>
  );
}
