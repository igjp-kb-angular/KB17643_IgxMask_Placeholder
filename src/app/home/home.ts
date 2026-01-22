import { Component } from '@angular/core';
import { IGX_INPUT_GROUP_DIRECTIVES } from '@infragistics/igniteui-angular/input-group';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';
import { IgxMaskDirective } from '@infragistics/igniteui-angular/directives';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IgxMaskDirective, FormsModule],
})
export class Home {
  public value: string = '';
}
