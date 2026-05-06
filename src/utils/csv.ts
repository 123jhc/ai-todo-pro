import type { Todo } from '../types/todo';

function escapeCsv(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportTodosToCsv(todos: Todo[]): void {
  const headers = ['ID', '标题', '描述', '截止日期', '优先级', '分类', '状态', '创建时间'];
  const rows = todos.map((t) =>
    [
      t.id,
      escapeCsv(t.title),
      escapeCsv(t.description ?? ''),
      t.dueDate,
      t.priority,
      escapeCsv(t.category),
      t.status === 'completed' ? '已完成' : '待完成',
      t.createdAt,
    ].join(',')
  );

  const bom = '﻿';
  const csv = bom + headers.join(',') + '\n' + rows.join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `todos-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
