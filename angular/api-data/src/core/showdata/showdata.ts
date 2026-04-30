import { Component, inject, signal } from '@angular/core';
import { ApiData } from '../../share/api-data';



@Component({
  selector: 'app-showdata',
  imports: [],
  templateUrl: './showdata.html',
  styleUrl: './showdata.css',
})
export class Showdata {
apidata:ApiData=inject(ApiData);
ngOnInit(){
  // this.getdataservice();
// this.postData();
this.deletedata(299);
}

// getData:any = signal([]);
// getdataservice(){
//   this.apidata.getData().subscribe({
//     next:(ele)=>{
//       console.log(ele);

//       this.getData.set(ele);
//       console.log(this.getData);
      
      
//     },

//   });
// }
postData(){
  let userdata={
      "title": "manchita's Product ",
      "price": 100,
      "description": "My product description",
      "categoryId": 300,
      "images": ["https://placeimg.com/640/480/any"]
  }

  this.apidata.sendData(userdata).subscribe({
    next:(ele)=>{
      console.log(ele);
      
    },
    error:(err)=>{
      console.log('error is there');
      
    },
  });
}
deletedata(id:any){
  this.apidata.deletedata(id).subscribe({
    next:(ele)=>{
      console.log(ele);
      
    },
    


  });
}
}
