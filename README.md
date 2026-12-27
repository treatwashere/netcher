<p align="center"><img src="assets/icon.png" width="112" alt=""></p>

# netcher

Flash OS images to SD cards and USB drives, safely and easily.

netcher is a fork of [balenaEtcher](https://github.com/balena-io/etcher) with its own name, logo and interface. The part that writes your drives is unchanged.

- **Three steps:** pick an image, pick a drive, flash.
- **Images from anywhere:** a file, a URL, a drag and drop, or another drive.
- **Safer by default:** system drives are hidden, and every byte is checked after writing.
- **Private:** no adverts, banners or error reports.

## Download

Installers are built by the **Build** workflow under the [Actions](https://github.com/treatwashere/netcher/actions) tab. Open the latest run and download the file for your system. They aren't code signed, so Windows and macOS warn you the first time you open the app.

## Run it from source

You need [Node.js 24](https://nodejs.org), Python 3 and a C++ compiler.

```sh
git clone https://github.com/treatwashere/netcher
cd netcher
npm ci
npm start
```

`npm run make` builds an installer for the system you're on. It ends up in `out/make`.

## Help

Something not working? [Open an issue](https://github.com/treatwashere/netcher/issues) with your operating system, the image you used and what happened. Please don't send netcher problems to balena.

The guides in [`docs`](docs) come from Etcher and still use its name.

## License

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for credits. netcher isn't made or endorsed by balena. Etcher and balena are trademarks of Balena Ltd.
