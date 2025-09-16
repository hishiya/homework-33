const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

const autoprefixer = require('gulp-autoprefixer').default || require('gulp-autoprefixer');

const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const browserSync = require('browser-sync').create();

gulp.task('scss', function () {
  return gulp.src('src/scss/**/*.scss')      
    .pipe(sourcemaps.init())                  
    .pipe(sass().on('error', sass.logError)) 
    .pipe(autoprefixer({                     
      cascade: false
    }))
    .pipe(cleanCSS())                       
    .pipe(sourcemaps.write('.'))              
    .pipe(gulp.dest('dist/css'))             
    .pipe(browserSync.stream());               
});

gulp.task('serve', function () {
  browserSync.init({
    server: {
      baseDir: "./"  
    }
  });

  gulp.watch('src/scss/**/*.scss', gulp.series('scss')); 
  gulp.watch('./*.html').on('change', browserSync.reload); 
});

gulp.task('default', gulp.series('scss', 'serve'));
