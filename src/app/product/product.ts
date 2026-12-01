import { Component, inject } from '@angular/core';
import {  FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product',
  styleUrl: './product.scss',
  templateUrl: './product.html',
})
export class Product {

  private  productdata=inject(FormBuilder)
formvalue: any[] = [];
  editIndex: number = -1;

 product=this.productdata.group({
 productid:[''],
 productname:[''],
 productdescriprtion:['']
  })
//   formvalue:any
//  product:FormGroup=new FormGroup({
 
//   productid:new FormControl(0),
//   productname:new FormControl(""),
//   productdescriprtion:new FormControl(""),

//  })


 Submit(){
   

  if (this.editIndex === -1) {

    // Add new record
    this.formvalue.push(this.product.value);
    

  } else {

    // Update existing record
    this.formvalue[this.editIndex] = this.product.value;

    this.editIndex = -1;
  }
}
Update(index: number) {
  
   // Load selected row values into form
    this.product.patchValue(this.formvalue[index]);

    // Store selected row index
    this.editIndex = index;
}
Delete(index: number) {
  this.formvalue.splice(index, 1);
}
}

