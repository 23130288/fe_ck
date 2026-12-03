export default interface FareOption {
    fare_id: string;
    name: string;
    cabin_class: string;
    price: number;
    baggage: {
        carry_on: string;
        checked: string;
    };
    refundable: boolean;
    changeable: boolean;
}