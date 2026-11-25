import {Component, Input, Output, EventEmitter } from '@angular/core';
//import {Component, signal, input, computed} from '@angular/core';
//import { DUMMY_USERS } from '../dummy-users';

//const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);


@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class UserComponent {

  // using decorators
  @Input({required: true}) avatar!: string;
  @Input({required: true}) name!: string;

  @Output() select = new EventEmitter();


  //using signal inputs
  // avatar = input.required<string>();
  // name = input.required<string>();

  get imagePath() {
    return 'assets/users/' + this.avatar;
  }

  onSelectedUser() {
    this.select.emit();
  }


  // selectedUser = DUMMY_USERS[randomIndex] ; without signal
  // selectedUser = signal(DUMMY_USERS[randomIndex]) ;

  //get imagePath() { //this we access property from wthin the same class
  //   return 'assets/users/' + this.selectedUser.avatar
//  }

  // with signals
  // imagePath = computed(() => 'assets/users/' + this.selectedUser().avatar)

  // onSelectUser() {
  //   const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
  //   this.selectedUser.set(DUMMY_USERS[randomIndex])
  //  // this.selectedUser =  DUMMY_USERS[randomIndex]; old implementation
  // }
}
