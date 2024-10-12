import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'kiloToGrams',
  standalone: true
})
export class KiloToGramsPipe implements PipeTransform {

  transform(value: any, ...args: any[]) {
    return value * 1000 + " g";
  }

}
