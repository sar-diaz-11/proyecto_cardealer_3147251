import { Controller, Delete, Get, Patch, Post, Param } from '@nestjs/common';

@Controller("lugares")
export class LugaresController {

  //endpoint:
  //destino del request
  //se escribe como una funcion 
  //en una clase controlador
  @Get()
  consultarLugares(): string {
    return "Aqui se prodran consultar todos los lugares"
  }

  @Get(":id")
  consultarLugarPorId(@Param("id") id:string ){
    return `aqui se va a consultar
            lugar con id:${id}`
  }

  @Post()
  crearLugar(): string {
    return "aqui se podran crear lugares"
  }

  @Patch()
  actualizarLugar(): string {
    return "aqui se actualizaran los lugares"
  }

  @Patch(":id")
  actualizarLugarPorId(@Param("id") id:string ){
    return `aqui se acualizara el lugar
            con id:${id}`
  }

  @Delete()
  eliminarLugares(): string {
    return "aqui se eliminaran los lugares"
  }

  @Delete(":id")
  eliminarLugarPorId(@Param("id") id:string ){
    return `aqui se eliminara el lugar
            con id:${id}`
  }
}
