import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { LoginService } from "../services/login-service";

export function rolGuard(roles: string[]): CanActivateFn {
  return () => {
    const lService = inject(LoginService);
    const router = inject(Router);

    const autorizado = roles.some((rol) => lService.tieneRol(rol));
    if (!autorizado) {
      router.navigate(['/homes']);
      return false;
    }
    return true;
  };
}
