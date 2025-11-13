"use client";

import { BookOpen, Bot, Calculator, FlaskConical, LucideProps } from "lucide-react";
import type { Subject } from "@/lib/types";

interface SubjectIconProps extends LucideProps {
  subject: Subject | string | null;
}

export function SubjectIcon({ subject, ...props }: SubjectIconProps) {
  switch (subject?.toLowerCase()) {
    case 'math':
      return <Calculator {...props} />;
    case 'english':
      return <BookOpen {...props} />;
    case 'science':
      return <FlaskConical {...props} />;
    default:
      return <Bot {...props} />;
  }
}
