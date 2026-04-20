import { useState, KeyboardEvent } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

type Filter = 'all' | 'active' | 'done';

export default function Index() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted, remaining, completed } = useTodos();
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTodo(input);
      setInput('');
    }
  };

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-16 sm:py-24">
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-10">todo</h1>

      <div className="w-full max-w-lg">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
          className="h-12 text-base border-black/20 focus-visible:ring-black placeholder:text-muted-foreground"
          autoFocus
        />

        {todos.length > 0 && (
          <>
            <div className="mt-6 divide-y divide-border border rounded">
              {filtered.map(todo => (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 px-4 py-3 group hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    checked={todo.done}
                    onCheckedChange={() => toggleTodo(todo.id)}
                    className="border-black/30 data-[state=checked]:bg-black data-[state=checked]:border-black"
                  />
                  <span
                    className={`flex-1 text-sm select-none ${
                      todo.done ? 'line-through text-muted-foreground' : ''
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-black/5 rounded"
                    aria-label="Delete todo"
                  >
                    <X className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
              <span>{remaining} left</span>

              <div className="flex gap-1">
                {(['all', 'active', 'done'] as Filter[]).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2 py-1 rounded transition-colors ${
                      filter === f
                        ? 'bg-black text-white'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {completed > 0 && (
                <button
                  onClick={clearCompleted}
                  className="hover:text-foreground transition-colors"
                >
                  clear done
                </button>
              )}
              {completed === 0 && <span />}
            </div>
          </>
        )}

        {todos.length === 0 && (
          <p className="text-center text-muted-foreground text-sm mt-12">
            Type something and press Enter.
          </p>
        )}
      </div>
    </div>
  );
}
