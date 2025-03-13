export interface Wallpaper{
    url:string;
    name:string;
}

interface Like extends Wallpaper{
    like:boolean;
    suggested:boolean;
    library:boolean;
}

export function useLibrary():Like[]{
    const wallpaper=useWallpapers();
    return wallpaper.filter((x)=>{x.library})
}

export function useLiked():Like[]{
    const wallpaper=useWallpapers();
    return wallpaper.filter((x)=>{x.like})
}

export function useSuggested():Like[]{
    const wallpaper=useWallpapers();
    return wallpaper.filter((x)=>{x.suggested})
}
export function useWallpapers():Like[]{
    return [{
        url:"https://ideogram.ai/assets/progressive-image/balanced/response/4BhJbH7nSSe_sgDWh9AG_Q",
        "name":"Couple",
        like:true,
        suggested:true,
        library:false

    },{
        url:"https://ideogram.ai/assets/progressive-image/balanced/response/-1780JBERAOsjlGqqero6w",
        "name":"Samurai",
        like:false,
        suggested:false,
        library:true
    },{
        url:"https://ideogram.ai/assets/progressive-image/balanced/response/V-yPCLJuRi-pc7kTD1rZBw",
        "name":"Cat",
        like:true,
        suggested:false,
        library:false
    },{
        url:"https://ideogram.ai/assets/progressive-image/balanced/response/GNfICyQsSFuMu3NrpOv0Gw",
        "name":"Buddha",
        like:true,
        suggested:true,
        library:false
    },{
        url:"https://ideogram.ai/assets/progressive-image/balanced/response/L6H-W3iOSiaHnSeqE2hwmg",
        "name":"Deer",
        like:false,
        suggested:false,
        library:true
    }
]
}