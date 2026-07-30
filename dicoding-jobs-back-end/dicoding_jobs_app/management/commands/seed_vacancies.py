from datetime import date, timedelta

from django.core.management.base import BaseCommand

from dicoding_jobs_app.models import Vacancy

ROLES = [
    ("Product Engineer", "Product Engineer"),
    ("Frontend Developer", "Frontend Developer"),
    ("Backend Engineer", "Backend Engineer"),
    ("Android Developer", "Android Developer"),
    ("iOS Developer", "iOS Developer"),
    ("Fullstack Developer", "Fullstack Developer"),
    ("DevOps Engineer", "DevOps Engineer"),
    ("QA Engineer", "QA Engineer"),
    ("Data Analyst", "Data Analyst"),
    ("Data Engineer", "Data Engineer"),
    ("Machine Learning Engineer", "Machine Learning Engineer"),
    ("UI/UX Designer", "UI/UX Designer"),
    ("Product Manager", "Product Manager"),
    ("Technical Writer", "Technical Writer"),
    ("Code Reviewer", "Code Reviewer"),
    ("Cloud Engineer", "Cloud Engineer"),
    ("Security Engineer", "Security Engineer"),
    ("Mobile Engineer", "Mobile Engineer"),
    ("Site Reliability Engineer", "Site Reliability Engineer"),
    ("Business Analyst", "Business Analyst"),
    ("Solution Architect", "Solution Architect"),
    ("Flutter Developer", "Flutter Developer"),
    ("React Native Developer", "React Native Developer"),
    ("System Analyst", "System Analyst"),
    ("IT Support Specialist", "IT Support Specialist"),
    ("Scrum Master", "Scrum Master"),
    ("Engineering Manager", "Engineering Manager"),
    ("Growth Engineer", "Growth Engineer"),
    ("Platform Engineer", "Platform Engineer"),
    ("Database Administrator", "Database Administrator"),
    ("Golang Developer", "Golang Developer"),
    ("Java Developer", "Java Developer"),
    ("Python Developer", "Python Developer"),
    ("PHP Developer", "PHP Developer"),
    ("Node.js Developer", "Node.js Developer"),
    ("Kotlin Developer", "Kotlin Developer"),
    ("Swift Developer", "Swift Developer"),
    ("Quality Assurance Lead", "Quality Assurance Lead"),
    ("Automation Tester", "Automation Tester"),
    ("Manual Tester", "Manual Tester"),
    ("Graphic Designer", "Graphic Designer"),
    ("Motion Designer", "Motion Designer"),
    ("Content Writer", "Content Writer"),
    ("Digital Marketing Specialist", "Digital Marketing Specialist"),
    ("SEO Specialist", "SEO Specialist"),
    ("Customer Success Specialist", "Customer Success Specialist"),
    ("People Operations", "People Operations"),
    ("Finance Analyst", "Finance Analyst"),
    ("Project Manager", "Project Manager"),
    ("Intern Software Engineer", "Intern Software Engineer"),
]

COMPANIES = [
    ("Dicoding Indonesia", "Technology", "50-100 Karyawan"),
    ("Goto Group", "Technology", "1000+ Karyawan"),
    ("Tokopedia", "E-Commerce", "1000+ Karyawan"),
    ("Bukalapak", "E-Commerce", "500-1000 Karyawan"),
    ("Traveloka", "Travel", "1000+ Karyawan"),
    ("Shopee Indonesia", "E-Commerce", "1000+ Karyawan"),
    ("Bank Jago", "Fintech", "200-500 Karyawan"),
    ("Flip.id", "Fintech", "100-200 Karyawan"),
    ("Ruangguru", "EdTech", "500-1000 Karyawan"),
    ("Zenius", "EdTech", "100-200 Karyawan"),
    ("Halodoc", "HealthTech", "200-500 Karyawan"),
    ("Amartha", "Fintech", "200-500 Karyawan"),
    ("Kopi Kenangan", "F&B Tech", "1000+ Karyawan"),
    ("Blibli", "E-Commerce", "1000+ Karyawan"),
    ("Xendit", "Fintech", "200-500 Karyawan"),
]

LOCATIONS = [
    "Kota Bandung",
    "Kota Jakarta Selatan",
    "Kota Jakarta Pusat",
    "Kota Surabaya",
    "Kota Yogyakarta",
    "Kota Semarang",
    "Kota Medan",
    "Kota Makassar",
    "Kota Denpasar",
    "Kota Malang",
    "Kab. Sleman",
    "Kab. Bandung",
    "Remote",
]

JOB_TYPES = [
    Vacancy.JobType.FULL_TIME,
    Vacancy.JobType.PART_TIME,
    Vacancy.JobType.CONTRACT,
    Vacancy.JobType.INTERN,
]

EXPERIENCES = [
    Vacancy.ExperienceLevel.LESS_THAN_ONE,
    Vacancy.ExperienceLevel.ONE_TO_THREE,
    Vacancy.ExperienceLevel.FOUR_TO_FIVE,
    Vacancy.ExperienceLevel.SIX_TO_TEN,
    Vacancy.ExperienceLevel.MORE_THAN_TEN,
]

DUTIES = [
    "Berkolaborasi dengan tim lintas fungsi untuk mengirimkan fitur berkualitas.",
    "Menulis kode yang bersih, teruji, dan mudah dipelihara.",
    "Mengikuti proses review dan continuous improvement.",
    "Menganalisis kebutuhan pengguna dan menerjemahkannya ke solusi teknis.",
    "Menjaga kualitas produk melalui testing dan monitoring.",
    "Mendokumentasikan keputusan teknis dan proses kerja.",
]


class Command(BaseCommand):
    help = "Seed minimal 50 lowongan kerja beragam untuk development/demo"

    def add_arguments(self, parser):
        parser.add_argument(
            "--count",
            type=int,
            default=50,
            help="Jumlah lowongan yang dibuat (default: 50)",
        )
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Hapus semua lowongan sebelum seed",
        )

    def handle(self, *args, **options):
        count = max(1, options["count"])
        if options["clear"]:
            deleted, _ = Vacancy.objects.all().delete()
            self.stdout.write(self.style.WARNING(f"Dihapus {deleted} lowongan lama"))

        created = []

        for i in range(count):
            title_base, position = ROLES[i % len(ROLES)]
            company_name, sector, company_size = COMPANIES[i % len(COMPANIES)]
            location = LOCATIONS[i % len(LOCATIONS)]
            job_type = JOB_TYPES[i % len(JOB_TYPES)]
            experience = EXPERIENCES[i % len(EXPERIENCES)]
            title = title_base

            show_salary = i % 4 != 3
            base = 4_500_000 + (i % 12) * 750_000
            salary_min = base if show_salary else None
            salary_max = base + 2_500_000 + (i % 5) * 500_000 if show_salary else None

            apply_before = date.today() + timedelta(days=30 + (i % 10) * 15)
            duty_a = DUTIES[i % len(DUTIES)]
            duty_b = DUTIES[(i + 2) % len(DUTIES)]
            is_remote = location == "Remote" or i % 5 == 0

            created.append(
                Vacancy(
                    title=title,
                    position=position,
                    company_name=company_name,
                    business_sector=sector,
                    company_size=company_size,
                    job_type=job_type,
                    location=location,
                    is_remote=is_remote,
                    experience_level=experience,
                    description=(
                        f"<p><strong>Tentang Perusahaan</strong></p>"
                        f"<p>{company_name} bergerak di sektor {sector} dan "
                        f"sedang membuka peluang untuk posisi {position}.</p>"
                        f"<p><strong>Deskripsi Pekerjaan</strong></p>"
                        f"<p>Kamu akan bergabung di lokasi {location}"
                        f"{' dengan opsi remote' if is_remote else ''} "
                        f"untuk mendukung pertumbuhan produk digital kami.</p>"
                        f"<p><strong>Tanggung Jawab</strong></p>"
                        f"<ul><li>{duty_a}</li><li>{duty_b}</li>"
                        f"<li>Berpartisipasi dalam sprint dan demo rutin.</li></ul>"
                        f"<p><strong>Kualifikasi</strong></p>"
                        f"<ul><li>Pengalaman relevan sesuai level yang diminta.</li>"
                        f"<li>Komunikasi baik dan mampu bekerja dalam tim.</li></ul>"
                    ),
                    candidates_needed=(i % 4) + 1,
                    salary_min=salary_min,
                    salary_max=salary_max,
                    show_salary=show_salary,
                    apply_before=apply_before,
                )
            )

        Vacancy.objects.bulk_create(created)
        total = Vacancy.objects.filter(is_delete=False).count()
        self.stdout.write(
            self.style.SUCCESS(
                f"Berhasil membuat {len(created)} lowongan beragam. Total aktif: {total}"
            )
        )
