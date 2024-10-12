import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lowerToUppercasePipe',
  standalone: true
})
export class LowerToUppercasePipePipe implements PipeTransform {

 transform(value: string, ...args: any[]) {
    return value.toUpperCase();
 }

 

}
