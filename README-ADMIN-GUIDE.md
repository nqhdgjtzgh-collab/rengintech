# Rengin Tech Website - Complete Guide

## 🎉 Congratulations! Your Website is Ready!

Your Rengin Tech agency website is now fully functional with:
- ✅ Professional landing page with all sections
- ✅ Working contact forms that send emails
- ✅ Admin panel to manage clients
- ✅ Database integration
- ✅ Responsive design
- ✅ Modern UI with shadcn/ui components

---

## 🌐 Website Features

### Main Website (http://localhost:3000)
- **Hero Section**: Eye-catching landing with your agency branding
- **About Us**: Company information and statistics
- **Services**: Display your web development, mobile apps, and digital solutions
- **Clients**: Dynamic client logos managed through admin panel
- **Contact Form**: Sends messages to your email
- **Booking Section**: Consultation booking system
- **Navigation**: Smooth scrolling between sections

### Admin Panel (http://localhost:3000/admin)
- **Client Management**: Add, edit, delete client logos
- **Message Management**: View and manage contact form submissions
- **Statistics**: Dashboard with overview metrics
- **Secure Login**: Password-protected admin access

---

## 🔐 Admin Panel Access

### Login Credentials
- **Email**: `admin@rengintech.com`
- **Password**: `admin123`

### How to Access Admin Panel
1. Go to `http://localhost:3000/admin`
2. Enter the login credentials above
3. You'll see the admin dashboard

---

## 📝 How to Use the Admin Panel

### Adding New Clients
1. Login to admin panel
2. Click "Add Client" button
3. Fill in the form:
   - **Client Name**: The company name
   - **Logo URL**: Direct link to client's logo image
   - **Website URL**: Client's website (optional)
   - **Description**: Brief description (optional)
   - **Display Order**: Number to control ordering (0 = first)
   - **Active**: Toggle to show/hide on website
4. Click "Create" to save

### Editing Existing Clients
1. In the clients table, click the edit (pencil) icon
2. Modify the information
3. Click "Update" to save changes

### Deleting Clients
1. Click the trash icon next to a client
2. Confirm the deletion
3. Client will be removed immediately

### Managing Contact Messages
1. Messages appear in the "Contact Messages" section
2. Unread messages have a "New" badge
3. Click the eye icon to mark as read
4. All messages are saved in the database

---

## 📧 Email Configuration

### Contact Form Emails
Contact form submissions are automatically sent to `rengintech@gmail.com`. 

**To change the email address:**
1. Open `/src/app/api/contact/route.ts`
2. Find this line:
   ```typescript
   to: "rengintech@gmail.com",
   ```
3. Replace with your preferred email address
4. Also update in `/src/app/api/booking/route.ts`

### Booking Emails
Booking requests are also sent to the same email address with detailed information about the service requested.

---

## 🎨 Customizing the Website

### Changing Company Information

#### Phone Numbers
Edit in `/src/app/page.tsx`:
```typescript
// Find the phone numbers section and update:
<div className="text-sm text-muted-foreground">+964 750 431 3705</div>
<div className="text-sm text-muted-foreground">+964 781 815 0571</div>
<div className="text-sm text-muted-foreground">+964 751 140 1782</div>
```

#### Email Address
Edit in `/src/app/page.tsx`:
```typescript
<div className="text-sm text-muted-foreground">rengintech@gmail.com</div>
```

#### Office Location
Edit in `/src/app/page.tsx`:
```typescript
<div className="text-sm text-muted-foreground">Erbil, Iraq</div>
```

### Changing Colors and Styling

#### Primary Color
Edit in `/src/app/globals.css`:
```css
:root {
  --primary: your-color-hex;
  --primary-foreground: your-text-color;
}
```

#### Typography
All text content can be edited directly in `/src/app/page.tsx`

### Adding New Services
Edit the services array in `/src/app/page.tsx`:
```typescript
const services = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Your New Service",
    description: "Description of your new service"
  }
]
```

**Current Services:**
- Web Development
- Mobile Apps  
- Graphic Design
- Motion Graphics
- Videography
- Photography
- Social Media Management

---

## 🖼️ Working with Images

### Client Logos
1. Upload client logos to an image hosting service (like Imgur, Cloudinary, etc.)
2. Copy the direct image URL
3. In admin panel, add the URL in the "Logo URL" field
4. Make sure URLs are direct links ending in `.jpg`, `.png`, `.svg`, etc.

### Recommended Logo Sizes
- **Format**: PNG with transparent background or SVG
- **Size**: 200x200 pixels or larger
- **File size**: Under 500KB for optimal loading

---

## 🔧 Technical Details

### Database
- **Type**: SQLite (file-based)
- **Location**: `/prisma/dev.db`
- **Tables**: Client, ContactMessage, Admin

### API Endpoints
- `GET/POST /api/clients` - Manage clients
- `PUT/DELETE /api/clients/[id]` - Update/delete specific client
- `POST /api/contact` - Handle contact form submissions
- `POST /api/booking` - Handle booking requests
- `GET /api/messages` - Get all contact messages
- `PATCH /api/messages/[id]` - Mark message as read

### File Structure
```
src/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── admin/
│   │   └── page.tsx          # Admin panel
│   └── api/
│       ├── clients/          # Client management API
│       ├── contact/          # Contact form API
│       ├── booking/          # Booking API
│       └── messages/         # Messages API
├── components/ui/            # UI components
└── lib/
    ├── db.ts                 # Database connection
    └── utils.ts              # Utility functions
```

---

## 🚀 Deployment

### For Production Deployment

1. **Update Admin Credentials** (IMPORTANT!)
   ```typescript
   // In /src/app/admin/page.tsx
   if (loginForm.email === 'your-email@domain.com' && loginForm.password === 'your-secure-password')
   ```

2. **Environment Variables**
   Create `.env.local` file:
   ```
   DATABASE_URL="file:./dev.db"
   ```

3. **Build the Project**
   ```bash
   npm run build
   npm start
   ```

### Recommended Hosting Platforms
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **Railway**
- **DigitalOcean**

---

## 🛠️ Maintenance

### Regular Tasks
1. **Backup Database**: Regularly backup `/prisma/dev.db`
2. **Update Content**: Use admin panel to manage clients
3. **Check Messages**: Respond to contact form submissions
4. **Monitor Performance**: Check website loading speed

### Troubleshooting

#### Admin Panel Not Loading
- Check if the server is running (`npm run dev`)
- Clear browser cache
- Check browser console for errors

#### Contact Form Not Working
- Check API endpoints in `/src/app/api/`
- Verify email configuration
- Check browser network tab for errors

#### Client Images Not Showing
- Verify image URLs are accessible
- Check if images are too large
- Ensure URLs are direct image links

---

## 📞 Support

If you encounter any issues:

1. **Check the browser console** for error messages
2. **Restart the development server**: `npm run dev`
3. **Check the dev.log file** for server errors
4. **Verify all file paths** are correct

### Common Solutions
- **Clear browser cache** if styling looks wrong
- **Restart the server** after making changes
- **Check file permissions** if uploads fail
- **Verify image URLs** are working

---

## 🎓 Next Steps

### Advanced Customizations You Can Make:
1. **Add blog functionality**
2. **Implement user authentication**
3. **Add file upload for client logos**
4. **Create multi-language support**
4. **Add analytics tracking**
5. **Implement SEO optimizations**

### Learning Resources:
- Next.js Documentation: https://nextjs.org/docs
- Prisma Documentation: https://www.prisma.io/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com/

---

## 🏁 Final Notes

Congratulations! You now have a professional, fully-functional agency website. The admin panel gives you complete control over your client listings, and the contact forms ensure you never miss a potential customer.

**Remember to:**
- Change the admin password before going live
- Update the email address to receive notifications
- Add your actual client logos
- Test all functionality before deployment

Your Rengin Tech website is ready to impress clients and grow your business! 🚀