
import React from 'react';
import { Plan } from './types';

export const WHATS_NUMBER = "5522999314743";

const BASIC_FEATURES = [
  'Rastreamento',
  'Monitoramento',
  'Acesso ao app 24hs',
  'Alerta ignição ligada ou desligada',
  'Cerca eletrônica',
  'Bloqueio do veículo pelo seu smatphone',
  'Localização em tempo real',
  'Alerta de movimento',
  'Controle de velocidade',
  'Relatórios'
];

const STANDARD_FEATURES = [
  ...BASIC_FEATURES,
  'Chaveiro',
  'Pane elétrica',
  'Pane seca',
  'Pane mecânica',
  'Guincho 200km',
  'Taxi',
  'Hotel',
  'Borracheiro',
  'Carga de Bateria',
  'Atendimento nacional com 0800'
];

export const NEW_PLANS_DATA = {
  Carro: [
    {
      id: 'basico-carro',
      name: 'Plano Básico Carro',
      price: 'R$ 59,90',
      features: BASIC_FEATURES,
      note: 'Ideal para quem busca segurança com economia.'
    },
    {
      id: 'padrao-carro',
      name: 'Plano Padrão Carro',
      price: 'R$ 89,90',
      featured: true,
      features: STANDARD_FEATURES,
      note: 'Proteção premium completa com assistência 24h.'
    }
  ],
  Moto: [
    {
      id: 'basico-moto',
      name: 'Plano Básico Moto',
      price: 'R$ 49,90',
      features: BASIC_FEATURES,
      note: 'O essencial para sua moto rodar protegida.'
    },
    {
      id: 'padrao-moto',
      name: 'Plano Padrão Moto',
      price: 'R$ 79,90',
      featured: true,
      features: STANDARD_FEATURES,
      note: 'Suporte total e controle na palma da mão.'
    }
  ]
};

// Flatten NEW_PLANS_DATA into a single PLANS array to support legacy imports
export const PLANS = [...NEW_PLANS_DATA.Carro, ...NEW_PLANS_DATA.Moto];

export const ICONS = {
  Location: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Shield: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
  ),
  Zap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  ),
  Smartphone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
  ),
  Lock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
  ),
  Message: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
  ),
  Sun: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
  ),
  Moon: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
  ),
  Car: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.84-.4H5.24a2 2 0 0 0-1.8 1.1L2 10.8V16h3" />
      <circle cx="7" cy="16" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  ),
  Motorcycle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="18" r="3" />
      <circle cx="19" cy="18" r="3" />
      <path d="M10 18V7a2 2 0 0 1 2-2h2l1 2h3" />
      <path d="M19 18v-4l-5-4" />
      <path d="m8 10 5 5" />
    </svg>
  )
};
