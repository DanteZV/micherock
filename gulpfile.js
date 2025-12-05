import gulp, { series, parallel } from "gulp";
import * as dartSass from "sass";
import gulpSass from "gulp-sass";
import sourcemaps from "gulp-sourcemaps";
import postcss from "gulp-postcss";
import autoprefixer from "autoprefixer";
import browserSync from "browser-sync";
import eslint from "gulp-eslint-new";

const sass = gulpSass(dartSass);

// CSS Task
export function css(done) {
  gulp
    .src("src/sass/app.scss")
    .pipe(sourcemaps.init())
    .pipe(sass().on("error", sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest("dist/css"))
    .pipe(browserSync.stream());
  done();
}

// JavaScript Task
export function javascript(done) {
  gulp
    .src("src/js/**/*.js")
    .pipe(eslint())
    .pipe(eslint.format())
    .pipe(gulp.dest("dist/js"));
  done();
}

// Server Task
function server(done) {
  browserSync.init({
    server: {
      baseDir: "./",
    },
  });
  done();
}

// Watch Task
function watchFiles(done) {
  gulp.watch("src/sass/**/*.scss", css);
  gulp.watch("src/js/**/*.js", javascript).on("change", browserSync.reload);
  gulp.watch("*.html").on("change", browserSync.reload);
  done();
}

// Default Task
export default series(parallel(css, javascript), parallel(server, watchFiles));
