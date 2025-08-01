import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {
    // Default styles
    this.renderer.setStyle(this.el.nativeElement, 'color', '#05142bff');
    this.renderer.setStyle(this.el.nativeElement, 'fontStyle', 'italic');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.3s ease');
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight('#2b7efc');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('#05142bff');
  }

  private highlight(color: string) {
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
  }
}
