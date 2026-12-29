from django.test import TestCase


class PortfolioPageTests(TestCase):
    def test_homepage_includes_verified_portfolio_content(self):
        response = self.client.get("/")

        self.assertEqual(response.status_code, 200)
        for content in (
            "Rivaldo Pedro Assis de Deus",
            "IT Support Specialist",
            "Ministry of State Administration",
            "Instituto Superior Dom Bosco",
            "JULY 7",
            "FEBRUARY 15",
            "Department of Computer Engineering",
            "Smart Agriculture System",
            "Inventory TCEL",
            "Computer Engineering Student Association",
            "https://github.com/Rival130/PEMS",
            "mailto:rivaa22102@gmail.com",
        ):
            with self.subTest(content=content):
                self.assertContains(response, content)

        self.assertNotContains(response, "Lorem ipsum")
        self.assertNotContains(response, "Brandon Johnson")

    def test_legacy_pages_redirect_to_their_portfolio_sections(self):
        section_by_path = {
            "/about/": "/#about",
            "/resume/": "/#experience",
            "/services/": "/#expertise",
            "/portfolio/": "/#projects",
            "/contact/": "/#contact",
        }

        for path, destination in section_by_path.items():
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertRedirects(response, destination)
