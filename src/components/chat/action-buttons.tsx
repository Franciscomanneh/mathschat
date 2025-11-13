"use client";

import { Button } from '@/components/ui/button';

interface ActionButtonProps {
  options: { label: string; value: string }[];
  onSelect: (value: string) => void;
}

export function ActionButtons({ options, onSelect }: ActionButtonProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(({ label, value }) => (
        <Button
          key={value}
          variant="outline"
          size="sm"
          onClick={() => onSelect(value)}
          className="bg-background hover:bg-accent/50 hover:border-accent"
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
