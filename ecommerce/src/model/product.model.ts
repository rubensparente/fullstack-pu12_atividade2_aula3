export class Product {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public price: number,
    public discount: number,
  ) {}
  
  getPrice() {
    return new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL' 
    }).format(this.price)
  }

  getPriceWithDiscount() {
    const priceWithDiscount = this.price * (1 - this.discount)
    return new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL' 
    }).format(priceWithDiscount)
  }
}