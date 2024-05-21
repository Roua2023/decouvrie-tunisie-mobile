export type TBeaconState = {
    activeBeacon: TBeacon | null,
    beaconsForIOS: any[],
    liveBeacons: any[],
}

export type TBeacon = {
    idBeacon: string;
    major: number;
    minor: number;
    distance: number;
    rssi: number;
    name:string,
}