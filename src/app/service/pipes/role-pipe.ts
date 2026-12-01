import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'role',
})
export class RolePipe implements PipeTransform {
  transform(value: string): string{
    
       if (value === 'manager') {
      return 'test manager';
    }
    else if (value === 'lead') {
      return 'testlead';
    }
    else if (value === 'designer') {
      return 'test designer';
    }
    else {
      return value;
    }

  }
  }
