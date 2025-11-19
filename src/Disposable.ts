export class Disposable {
  private disposed: boolean = false;
  constructor(public name: string) {}
  [Symbol.dispose](): void {
    if (!this.disposed) {
      this.disposed = true;
      console.trace("disposed", this);
    }
  }

  public useIt() {
    // ..
  }
}
