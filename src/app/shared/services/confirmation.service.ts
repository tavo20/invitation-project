import { Injectable } from '@angular/core';
import { MainService } from './main.service';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';

export interface ConfirmationPayload {
  invitationId: string | number | null;
  invitationSlug: string | null;
  numero_confirmados: number;
  names: string;
  comment: string;
  timestamp: string;
  type?: 'confirmacion' | 'hospedaje';
  status?: 'pending' | 'pendiente' | 'confirmed' | 'cancelled' | 'confirmado';
}

export interface CreateInvitationPayload {
  id_invitacion: string;
  numero_confirmados: number;
  names: string;
  type: 'confirmacion';
  status: 'pendiente';
}

/** Documento tal como viene de Mongo / el backend. */
export interface ConfirmationDocument {
  _id: string;
  names: string;
  type: string;
  status: string;
  id_invitacion: string;
  numero_confirmados: number;
  descripcion?: string;
  mesa_id?: string | null;
  /** Solo en la consulta del invitado, si confirmó y ya tiene mesa. */
  mesa?: { name: string } | null;
  deleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export interface ConfirmationApiSuccess<T = ConfirmationDocument> {
  success: true;
  data: T;
}

export interface ConfirmationApiError {
  success: false;
  message: string;
  error?: unknown;
}

export type ConfirmationApiResponse<T = ConfirmationDocument> =
  | ConfirmationApiSuccess<T>
  | ConfirmationApiError;

export interface ConfirmationInviteContext {
  id: string | number | null;
  slug: string | null;
  data: any;
  theme?: string;
  typeConfirmation?: string;
  template?: string;
  invitation_per_user?: string;
  /** Ya pasó el evento: los invitados no pueden confirmar. */
  confirmacionesCerradas?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {
  private readonly BACKEND_URL = environment.apiUrl;
  private readonly PATH = 'api/invitation-confirmation';

  constructor(private main: MainService, private http: HttpClient) {}

  /** Resuelve la invitación por id o slug para la pantalla de confirmación. */
  async getInvitationContext(param: string): Promise<ConfirmationInviteContext | null> {
    const record =(await this.main.getDataById_Invitation({ id: param })) 
      // ??
      // this.main.getDataBySlug({ slug: param });

    if (!record) return null;


    return {
      id: record.id ?? null,
      slug: record.slug ?? null,
      data: record.data ?? null,
      theme: record.data?.confirmationTheme ?? record.data?.confirmation?.theme ?? null,
      typeConfirmation: record.data?.typeConfirmation ?? '',
      invitation_per_user: record?.invitation_per_user ?? '',
      confirmacionesCerradas: record?.confirmacionesCerradas === true
    };
  }

  /** Guarda la confirmación en el backend y devuelve su id. Modo user crea su confirmación. */
  async submitConfirmation(
    payload: Omit<ConfirmationPayload, 'timestamp'>
  ): Promise<string> {
    const confirmation: ConfirmationPayload = {
      ...payload,
      timestamp: new Date().toISOString(),
      type: 'confirmacion'
    };

    const response = await lastValueFrom(
      this.http.post<ConfirmationApiResponse>(
        `${this.BACKEND_URL}${this.PATH}/create`,
        confirmation
      )
    );

    if (response.success) {
      return response.data._id;
    }

    throw new Error(response.message || 'Failed to save confirmation');
  }

  /** Crea una invitación por persona con el payload del backend. */
  async createInvitation(payload: {
    id_invitacion: string;
    numero_confirmados: number;
    names: string;
  }): Promise<boolean> {
    const body: CreateInvitationPayload = {
      id_invitacion: payload.id_invitacion,
      numero_confirmados: payload.numero_confirmados,
      names: payload.names,
      type: 'confirmacion',
      status: 'pendiente'
    };

    const response = await lastValueFrom(
      this.http.post<ConfirmationApiResponse>(
        `${this.BACKEND_URL}${this.PATH}/create`,
        body
      )
    );

    if (response.success) {
      return response.success;
    }

    throw new Error(response.message || 'Failed to create invitation');
  }

  /** Lista confirmaciones por id de invitación. */
  async getConfirmationsByInvitation(
    invitationId: string
  ): Promise<ConfirmationDocument[]> {
    const response = await lastValueFrom(
      this.http.get<ConfirmationApiResponse<ConfirmationDocument[]>>(
        `${this.BACKEND_URL}${this.PATH}/all-by-invitation/${invitationId}`
      )
    );

    if (response.success) {
      return Array.isArray(response.data) ? response.data : [];
    }

    throw new Error(response.message || 'Failed to load confirmations');
  }

  /** Busca una confirmación por id dentro de la invitación. */
  async getConfirmationById(
    invitationId: string,
    confirmationId: string
  ): Promise<ConfirmationDocument | null> {
    const confirmations = await this.getConfirmationsByInvitation(invitationId);
    return confirmations.find((item) => item._id === confirmationId) ?? null;
  }

  public getConfirmationInvitationById(
    confirmationId: string
  ): Observable<any | null> {
    return this.http.get<any>(
        `${this.BACKEND_URL}${this.PATH}/get-one/${confirmationId}`
      )
    ;
  }

  /** Actualiza una confirmación existente. */
  async updateConfirmation(
    confirmationId: string,
    payload: {
      names?: string;
      numero_confirmados?: number;
      descripcion?: string;
      status?: string;
      mesa_id?: string | null;
    }
  ): Promise<boolean> {
    const response = await lastValueFrom(
      this.http.put<ConfirmationApiResponse>(
        `${this.BACKEND_URL}${this.PATH}/update/${confirmationId}`,
        payload
      )
    );

    if (!response.success) {
      throw new Error(response.message || 'No se pudo actualizar');
    }

    return true;
  }

  /** Elimina una confirmación por su _id. */
  async deleteConfirmation(confirmationId: string): Promise<boolean> {
    const response = await lastValueFrom(
      this.http.put<ConfirmationApiResponse>(
        `${this.BACKEND_URL}${this.PATH}/update/${confirmationId}`,
        { deleted: true }
      )
    );
    return response.success;
  }
}
