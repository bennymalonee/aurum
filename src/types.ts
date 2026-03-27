export type Screen = 
  | 'dashboard' 
  | 'markets' 
  | 'strategies' 
  | 'bot-operator' 
  | 'risk-hub' 
  | 'analytics' 
  | 'audit-log' 
  | 'broker'
  | 'backtest-lab'
  | 'admin-team'
  | 'settings'
  | 'docs'
  | 'compliance';

export interface NavItem {
  id: Screen;
  label: string;
  icon: string;
  category?: string;
}
