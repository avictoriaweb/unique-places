import { Directive, ElementRef, inject, input, InputSignal, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  standalone: true,
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
  },
})
export class TooltipDirective implements OnDestroy {
  private element:ElementRef = inject(ElementRef<HTMLElement>);
  private renderer:Renderer2 = inject(Renderer2);
  private tooltip: HTMLElement | null = null;

  tooltipText:InputSignal<string> = input('', { alias: 'appTooltip' });

  show():void {
    if (!this.tooltipText()) {
      return;
    }

    this.tooltip = this.renderer.createElement('span');
    this.renderer.appendChild(this.tooltip, this.renderer.createText(this.tooltipText()));
    this.renderer.addClass(this.tooltip, 'tooltip');
    this.renderer.appendChild(document.body, this.tooltip);

    const rect: DOMRect = this.element.nativeElement.getBoundingClientRect();

    const buttonCenterX:number = rect.left + rect.width / 2;
    const tooltipRightEdge:number = buttonCenterX + 20;
    const right:number = window.innerWidth - tooltipRightEdge;
    const top:number = rect.bottom + 17;

    this.renderer.setStyle(this.tooltip, 'top', `${top}px`);
    this.renderer.setStyle(this.tooltip, 'right', `${right}px`);
    this.renderer.setStyle(this.tooltip, 'max-width', `${tooltipRightEdge - 16}px`);

  }

  hide():void {
    if (this.tooltip) {
      this.renderer.removeChild(document.body, this.tooltip);
      this.tooltip = null;
    }
  }

  ngOnDestroy():void {
    this.hide();
  }
}
