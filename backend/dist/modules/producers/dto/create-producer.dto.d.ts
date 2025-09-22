export declare class CreateProducerDto {
    cpfCnpj: string;
    name: string;
    email?: string;
    phone?: string;
    type: 'INDIVIDUAL' | 'COMPANY';
}
