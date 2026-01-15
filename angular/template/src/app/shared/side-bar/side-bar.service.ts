import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { DataService } from '../data/data.service';
import { CommonService } from '../common/common.service';
import { SideBarData } from '../models/models';
interface MainMenu {
  menu: MenuItem[];
}

interface MenuItem {
  menuValue: string;
  showSubRoute: boolean;  
}
@Injectable({
  providedIn: 'root',
})
export class SideBarService {
  private renderer: Renderer2;
  public toggleSideBar: BehaviorSubject<string> = new BehaviorSubject<string>(
    localStorage.getItem('isMiniSidebar') || "false"
  );
  public sideBarPosition: BehaviorSubject<string> = new BehaviorSubject<string>(
  localStorage.getItem('sideBarPosition') || 'false'
);

  public layoutPosition: BehaviorSubject<string> = new BehaviorSubject<string>(
    localStorage.getItem('layoutPosition') || '1'
  );
  public toggleMobileSideBar: BehaviorSubject<string> = new BehaviorSubject<string>(
    localStorage.getItem('isMobileSidebar') || "false"
  );

  public expandSideBar: BehaviorSubject<string> = new BehaviorSubject<string>("false");

    public themeColors: BehaviorSubject<string> = new BehaviorSubject<string>(
    localStorage.getItem('themeColor') || 'light'
  );


  constructor(private data: DataService,rendererFactory: RendererFactory2,private common: CommonService) {
    this.renderer = rendererFactory.createRenderer(null, null);
    if (localStorage.getItem('isMiniSidebar') == 'true') {
      this.expandSideBar.next("false");
    } else {
      this.expandSideBar.next("true");
    }
  }


 public switchSideMenuPosition(): void {
  const isMiniSidebar = localStorage.getItem('isMiniSidebar');
  console.log("Before toggle, isMiniSidebar:", isMiniSidebar);

  const menuValue = sessionStorage.getItem('menuValue');
  console.log("Session menuValue:", menuValue);

  if (isMiniSidebar) {
    this.toggleSideBar.next("false");
    localStorage.removeItem('isMiniSidebar');
    
    this.data.sideBar.forEach((mainMenus: MainMenu) => {
      mainMenus.menu.forEach((resMenu: MenuItem) => {
        if (menuValue && menuValue === resMenu.menuValue) {
          console.log("Match found for menuValue:", resMenu.menuValue);
          resMenu.showSubRoute = true;
        }
      });
    });
  } else {
    this.toggleSideBar.next('true');
    localStorage.setItem('isMiniSidebar', 'true');

    this.data.sideBar.forEach((mainMenus: MainMenu) => {
      mainMenus.menu.forEach((resMenu: MenuItem) => {
        resMenu.showSubRoute = false;
      });
    });
  }

  // Optional: If UI doesn’t update, trigger change detection
  //
 }

  public switchMobileSideBarPosition(): void {
    if (localStorage.getItem('isMobileSidebar')) {
      this.toggleMobileSideBar.next("false");
      localStorage.removeItem('isMobileSidebar');
    } else {
      this.toggleMobileSideBar.next("true");
      localStorage.setItem('isMobileSidebar', 'true');
    }
  }
  public changeThemeColor(themeColors: string): void {
    this.themeColors.next(themeColors);
    localStorage.setItem('themeColor', themeColors);
    this.renderer.setAttribute(
      document.documentElement,
      'data-bs-theme', 
      themeColors === 'light'
        ? 'light'
        : 'dark'
    );
  }
  layoutHidden=false;
  togglehidden():void{
  // this.layoutHidden=!this.
  const hidden=document.body;
    this.layoutHidden = !this.layoutHidden;
  if(this.layoutHidden){
    hidden.classList.add('hidden-layout')
  }else(
    hidden.classList.remove('hidden-layout')
  )
}
public sidebarData: Array<SideBarData> = [];
 private collapseSubMenuSource = new Subject<void>();
  collapseSubMenu$ = this.collapseSubMenuSource.asObservable();

  triggerCollapseSubMenus() {
    this.collapseSubMenuSource.next();
  }
}
