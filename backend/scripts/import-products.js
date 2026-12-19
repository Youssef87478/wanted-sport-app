const fs=require('fs'),path=require('path');
(process.env.IMPORT_ENV||'').split(/\n/).forEach(l=>{const i=l.indexOf('=');if(i>0)process.env[l.slice(0,i).trim()]=l.slice(i+1).trim();});
const mongoose=require('mongoose');
const {v2:cloudinary}=require('cloudinary');
const User=require('../models/User');
const Product=require('../models/Product');
cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
const root=process.env.IMPORT_DIR||'/tmp/products';
function walk(d){let o=[];for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())o=o.concat(walk(p));else o.push(p);}return o;}
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function catOf(v){const c=norm(v);if(c.includes('tony'))return'Tonyat';if(c.includes('surv'))return'Survets';if(c.includes('godas')||c.includes('chauss')||c.includes('sneak')||c.includes('basket'))return'Godasat';return null;}
(async()=>{
 const files=walk(root);
 console.log('files',files.length,files.slice(0,5));
 let catFile=files.find(f=>path.basename(f).toLowerCase()==='catalogue.json')||files.find(f=>f.endsWith('.json'));
 let items=[];
 if(catFile){const raw=JSON.parse(fs.readFileSync(catFile,'utf8'));items=Array.isArray(raw)?raw:(raw.products||raw.items||raw.catalogue||Object.values(raw).find(Array.isArray)||[]);console.log('catalogue',catFile,items.length,JSON.stringify(items[0]||{}).slice(0,500));}
 const imgs=files.filter(f=>/\.(jpe?g|png|webp|avif)$/i.test(f));
 console.log('images',imgs.length);
 if(!items.length){items=imgs.map(f=>({name:path.basename(f).replace(/\.[^.]+$/,''),image:path.basename(f)}));}
 await mongoose.connect(process.env.MONGODB_URI);
 let admin=await User.findOne({email:process.env.ADMIN_EMAIL});
 if(!admin){admin=await User.create({name:process.env.ADMIN_NAME||'Youssef Alilou',email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD,role:'admin'});console.log('admin created');}else console.log('admin exists');
 const prices={Tonyat:149,Survets:249,Godasat:249};
 const sizes={Tonyat:['S','M','L','XL','XXL'],Survets:['S','M','L','XL','XXL'],Godasat:['40','41','42','43','44']};
 let ok=0,skip=0;const byCat={};
 for(let idx=0;idx<items.length;idx++){
  const it=items[idx];
  const imgField=it.image||it.img||it.photo||it.file||it.filename||it.imageFile||(Array.isArray(it.images)?(typeof it.images[0]==='string'?it.images[0]:it.images[0]&&it.images[0].url):it.images)||'';
  const base=path.basename(String(imgField).split('?')[0]);
  let file=imgs.find(f=>path.basename(f)===base)||imgs.find(f=>norm(path.basename(f))===norm(base))||imgs[idx];
  const category=catOf(it.category||it.categorie||it.type||it.collection||file)||catOf(it.name||it.title)||'Tonyat';
  const name=String(it.name||it.title||it.nom||path.basename(file).replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ')).trim();
  const sku=String(it.sku||it.id||it.code||('WS-'+category.slice(0,3).toUpperCase()+'-'+String(idx+1).padStart(3,'0'))).trim();
  if(!file){console.log('no image',name);skip++;continue;}
  const up=await cloudinary.uploader.upload(file,{folder:'wanted-sport/products',public_id:slug(sku+'-'+name),overwrite:true,resource_type:'image'});
  const colors=it.colors||it.color||it.couleur||it.couleurs||[];
  const doc={name,description:String(it.description||it.desc||(name+' — '+category+' WANTED SPORT, disponible à Laâyoune. Livraison rapide partout au Maroc, paiement à la livraison.')),price:prices[category],discountPrice:0,countInStock:10,sku,category,brand:'WANTED SPORT',sizes:Array.isArray(it.sizes)&&it.sizes.length?it.sizes.map(String):sizes[category],colors:(Array.isArray(colors)?colors.map(String).filter(Boolean):[String(colors)].filter(Boolean)).length?(Array.isArray(colors)?colors.map(String).filter(Boolean):[String(colors)]):['Standard'],collections:category,images:[{url:up.secure_url,altText:name}],isFeatured:idx<8,isPublished:true,rating:0,numReviews:0,user:admin._id};
  await Product.findOneAndUpdate({sku},doc,{upsert:true,new:true});
  ok++;byCat[category]=(byCat[category]||0)+1;console.log(ok,category,name,sku);
 }
 console.log('DONE ok',ok,'skip',skip,JSON.stringify(byCat),'totalInDb',await Product.countDocuments());
 await mongoose.disconnect();
})().catch(e=>{console.error(e);process.exit(1);});
