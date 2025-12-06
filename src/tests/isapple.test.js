import { expect } from 'vitest';
import isapple from '../helper/isapple'
//Comprobamso que el tipo de dato es boolean
describe('isapple', () => {
    it("Comprobamos que devuelve boolean", () => {
        const reultado = isapple("manzana");
        expect(typeof reultado).toBe("boolean");
    });

     it("Comprobamos que devuelve true si el string es manzana", () => {
         expect(isapple("manzana")).toBe(true);
    });

      it("Debe debvolver false si se introduce una string que no sea manzana", () => {
            expect(isapple("peras")).toBe(false);
    });
})
