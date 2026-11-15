// Primary homepage action combines the centralized transition link with the
// pointer-only magnet effect; keyboard and touch behavior stays native.
// 首页主操作组合集中式转场链接与仅指针磁吸效果；键盘和触摸保持原生行为。

import { UiAction } from '@/runtime/neoverse-ui';
import { ArrowUpRight } from 'lucide-react';
import { Magnet } from '@/components/react-bits/magnet';
import { TransitionLink } from '@/features/transition';

interface PrimaryActionProps {
  href: string;
  label: string;
}

export function PrimaryAction({ href, label }: PrimaryActionProps) {
  return (
    <Magnet className="home-primary-action">
      <UiAction asChild variant="primary" className="home-cta" data-nd-interaction="cta">
        <TransitionLink href={href}>
          {label}
          <ArrowUpRight aria-hidden="true" size={17} />
        </TransitionLink>
      </UiAction>
    </Magnet>
  );
}
