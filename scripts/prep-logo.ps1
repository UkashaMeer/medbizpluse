Add-Type -AssemblyName System.Drawing
$code = @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class LogoPrep {
  public static void Run(string srcPath, string headerPath, string footerPath) {
    using (var src = new Bitmap(srcPath)) {
      var rect = new Rectangle(0, 0, src.Width, src.Height);
      var data = src.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
      int len = Math.Abs(data.Stride) * src.Height;
      byte[] bytes = new byte[len];
      Marshal.Copy(data.Scan0, bytes, 0, len);
      src.UnlockBits(data);
      int minX = src.Width, minY = src.Height, maxX = 0, maxY = 0;
      for (int y = 0; y < src.Height; y++) {
        int row = y * data.Stride;
        for (int x = 0; x < src.Width; x++) {
          if (bytes[row + x * 4 + 3] > 18) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      int pad = 12;
      minX = Math.Max(0, minX - pad);
      minY = Math.Max(0, minY - pad);
      maxX = Math.Min(src.Width - 1, maxX + pad);
      maxY = Math.Min(src.Height - 1, maxY + pad);
      int w = maxX - minX + 1;
      int h = maxY - minY + 1;
      using (var crop = new Bitmap(w, h, PixelFormat.Format32bppArgb)) {
        using (var g = Graphics.FromImage(crop)) {
          g.DrawImage(src, new Rectangle(0, 0, w, h), new Rectangle(minX, minY, w, h), GraphicsUnit.Pixel);
        }
        int targetH = 168;
        int targetW = (int)Math.Round(w * (targetH / (double)h));
        SaveScaled(crop, headerPath, targetW, targetH);
        var fd = crop.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int flen = Math.Abs(fd.Stride) * h;
        byte[] fb = new byte[flen];
        Marshal.Copy(fd.Scan0, fb, 0, flen);
        for (int i = 0; i < flen; i += 4) {
          int b = fb[i], gch = fb[i + 1], r = fb[i + 2], a = fb[i + 3];
          if (a < 12) continue;
          double l = 0.2126 * r + 0.7152 * gch + 0.0722 * b;
          if (l < 130) {
            double t = (1.0 - l / 130.0) * 0.92;
            fb[i + 2] = (byte)Math.Min(255, Math.Round(r + (236 - r) * t));
            fb[i + 1] = (byte)Math.Min(255, Math.Round(gch + (246 - gch) * t));
            fb[i] = (byte)Math.Min(255, Math.Round(b + (252 - b) * t));
          }
        }
        Marshal.Copy(fb, 0, fd.Scan0, flen);
        crop.UnlockBits(fd);
        SaveScaled(crop, footerPath, targetW, targetH);
      }
    }
  }

  static void SaveScaled(Bitmap crop, string path, int targetW, int targetH) {
    using (var dest = new Bitmap(targetW, targetH, PixelFormat.Format32bppArgb)) {
      using (var g = Graphics.FromImage(dest)) {
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.DrawImage(crop, 0, 0, targetW, targetH);
      }
      dest.Save(path, ImageFormat.Png);
    }
  }
}
'@
Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing
New-Item -ItemType Directory -Force -Path "D:\medbizpluse website\public\images" | Out-Null
[LogoPrep]::Run(
  "D:\medbizpluse website\logo.png",
  "D:\medbizpluse website\public\logo.png",
  "D:\medbizpluse website\public\logo-light.png"
)
Write-Output "logo ready"
