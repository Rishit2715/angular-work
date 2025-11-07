import { Routes } from "@angular/router";
import { ContactList } from "./contact-list/contact-list";
import { ContactDetail } from "./contact-detail/contact-detail";

export const CONTACTS_ROUTES: Routes = [
   {path:'',component:ContactList,title:'Contact List'},
   {path:':id',component:ContactDetail,title:'Contact Detail'}
];
