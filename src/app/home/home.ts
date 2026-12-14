import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  imports: [IgxGridComponent, IgxColumnComponent, IgxButtonDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  readonly grid = viewChild.required(IgxGridComponent);

  readonly sampleData = signal([
    { id: 1, name: 'John', country: 'USA', age: 37 },
    { id: 2, name: 'Alice', country: 'India', age: 32 },
    { id: 3, name: 'Bob', country: 'Korea', age: 25 },
    { id: 4, name: 'Doe', country: 'Japan', age: 20 },
  ]);

  onClickEditCell(): void {
    const grid = this.grid();
    const cell = grid.getCellByColumn(3, 'name');

    // これが無いと、アクティブなセルが元の場所に残り、編集中のセルと食い違う。
    grid.navigation.setActiveNode({
      row: cell.row.index,
      column: cell.column.visibleIndex,
    });

    cell.editMode = true;
  }
}
