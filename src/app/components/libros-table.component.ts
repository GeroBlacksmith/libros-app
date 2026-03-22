import { Component, OnInit } from '@angular/core';
import { ApiResponse, Libro } from '../models/libros';
import { LibrosService } from '../services/libros.service';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MultiSelectModule } from 'primeng/multiselect';
import { FormsModule } from '@angular/forms';
import { Table } from 'primeng/table';
import { CustomerService } from '../services/customer.service';
import { Customer, Representative } from '../domain/customer';
import { ImportsModule } from '../../imports';


@Component({
    standalone: true,
    selector: 'app-libros-table',
    templateUrl: './libros-table.component.html',
    imports: [TableModule, CommonModule, HttpClientModule, MultiSelectModule, FormsModule, ImportsModule],
    providers: [LibrosService],
})
export class LibrosTableComponent implements OnInit {

    //filtros
    customers!: Customer[];

    representatives!: Representative[];

    statuses!: any[];

    // loading: boolean = true;

    activityValues: number[] = [0, 100];

    ///


    libros: Libro[] = [];
    totalRecords: number = 0;
    loading: boolean = true;
    rows: number = 10;

    constructor(private librosService: LibrosService,

        private customerService: CustomerService
    ) { }

    ngOnInit(): void {

        this.customerService.getCustomersLarge().then((customers) => {
            this.customers = customers;
            this.loading = false;

            this.customers.forEach((customer) => (customer.date = new Date(<Date>customer.date)));
        });

        this.representatives = [
            { name: 'Amy Elsner', image: 'amyelsner.png' },
            { name: 'Anna Fali', image: 'annafali.png' },
            { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
            { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
            { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
            { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
            { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
            { name: 'Onyama Limba', image: 'onyamalimba.png' },
            { name: 'Stephen Shaw', image: 'stephenshaw.png' },
            { name: 'Xuxue Feng', image: 'xuxuefeng.png' }
        ];

        this.statuses = [
            { label: 'Unqualified', value: 'unqualified' },
            { label: 'Qualified', value: 'qualified' },
            { label: 'New', value: 'new' },
            { label: 'Negotiation', value: 'negotiation' },
            { label: 'Renewal', value: 'renewal' },
            { label: 'Proposal', value: 'proposal' }
        ];
    }

    loadLibros(event: TableLazyLoadEvent) {
        this.loading = true;
        const offset = event.first || 0;
        const limit = event.rows || this.rows;

        this.librosService.getLibros(offset, limit).subscribe({
            next: (res: ApiResponse) => {
                console.log(res)
                this.libros = res.data;
                this.totalRecords = res.totalRecords;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error:', err);
                this.loading = false;
            }
        });
    }


    /// 
    clear(table: Table) {
        table.clear();
    }

    getSeverity(status: string) {
        switch (status) {
            case 'unqualified':
                return 'danger';

            case 'qualified':
                return 'success';

            case 'new':
                return 'info';

            case 'negotiation':
                return 'warning';

            default:
                return undefined;
            
        }
    }
}