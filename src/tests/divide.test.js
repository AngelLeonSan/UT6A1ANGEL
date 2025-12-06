import divide from "../helper/divide"

describe("divide", () => {
    //TESTS: 
    //Primero calcula que el resultado de la division sea numero
    it("Apartado I: Comprobamos que el tipo de dato es numerico", () => {
        const resultado = divide(10 , 2);
        expect(typeof resultado).toBe('number');
       });

       //Si es un string es null
    it ("II debemos  devoolver null si es una string" , () => {
        const comprobacion = divide("stringPrueba", 2)
        expect(comprobacion).toBe(null)
    });
        //Realizamos las division
    it ("III realizamos division de 10/2" , () => {
        const calculo = divide(10, 2);
        expect(calculo).toBe(5)
    });

    it ("IV realizamos division de 10 entre 4" , () => {
        const calculo = divide(10, 4);+
        expect(calculo).toBe(2.5);
    });
        //Si es por 0 la division devolvemos null
    it ("V La division por cero que debe devolver null" , () => {
        const operacion = divide(7, 0)
        expect(operacion).toBe(null)
    });



})