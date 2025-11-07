export interface RobotPosition {
  x: number;
  y: number;
  z: number;
}

export interface RobotState {
  position: RobotPosition;
  joints: {
    j1: number;
    j2: number;
    j3: number;
  };
  toolEngaged: boolean;
  conveyorOn: boolean;
  lastCheck: string | null;
}

export interface Settings {
  port: string;
  baudRate: number;
  speed: number;
  step: number;
}

export interface LogMessage {
  id: number;
  type: 'sent' | 'received' | 'system';
  message: string;
  timestamp: string;
}

export enum AppView {
  Dashboard = 'Dashboard',
  ManualControl = 'Manual Control',
  Camera = 'Camera & Vision',
  SystemCheck = 'System Check',
  Settings = 'Settings',
}

export interface DetectedObject {
  id: number;
  label: 'Cube' | 'Sphere' | 'Cylinder';
  confidence: number;
  box: [number, number, number, number]; // [x, y, width, height]
}