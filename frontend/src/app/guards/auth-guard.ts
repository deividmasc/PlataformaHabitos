import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  // Injeta o GPS para podermos mandar o usuário para outras telas
  const router = inject(Router);

  // Procura o crachá na carteira do navegador
  const token = localStorage.getItem('token');

  if (token) {
    // Se tem o token, a catraca está liberada!
    return true;
  } else {
    // Se não tem o token, expulsa de volta pra tela de login
    router.navigate(['/login']);
    return false;
  }
};
