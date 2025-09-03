import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appOnlyNumbers]', 
  standalone: true 
})
export class OnlyNumbersDirective {

  constructor(
    private el: ElementRef<HTMLInputElement>,
    private ngControl: NgControl 
  ) { }

  @HostListener('input', ['$event.target.value'])
  onInput(value: string) {
    const sanitizedValue = value.replace(/\D/g, '');
    this.ngControl.control?.setValue(sanitizedValue, { emitEvent: false });
    this.el.nativeElement.value = sanitizedValue;
  }
}